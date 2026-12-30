import express from 'express';
import JSZip from 'jszip';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_NAI_MODELS = new Set([
  'nai-diffusion-4-5-full',
  'nai-diffusion-4-5-curated',
  'nai-diffusion-4-full',
  'nai-diffusion-4-curated',
  'nai-diffusion-3',
]);

const ALLOWED_SAMPLERS = new Set([
  'k_euler',
  'k_euler_ancestral',
  'k_dpmpp_2s_ancestral',
  'k_dpmpp_2m',
  'k_dpmpp_sde',
]);

interface NovelAIGenerateBody {
  token?: unknown;
  prompt?: unknown;
  negativePrompt?: unknown;
  model?: unknown;
  width?: unknown;
  height?: unknown;
  steps?: unknown;
  scale?: unknown;
  sampler?: unknown;
  seed?: unknown;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Stateless, zero-persistence NovelAI image proxy.
  // Token is used solely for the outbound request and never logged or stored.
  app.post('/api/novelai/generate', async (req, res) => {
    const body = (req.body ?? {}) as NovelAIGenerateBody;

    const rawToken = typeof body.token === 'string' ? body.token.trim() : '';
    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    const negativePrompt =
      typeof body.negativePrompt === 'string' ? body.negativePrompt.trim() : '';
    const model =
      typeof body.model === 'string' && ALLOWED_NAI_MODELS.has(body.model)
        ? body.model
        : 'nai-diffusion-4-5-full';
    const sampler =
      typeof body.sampler === 'string' && ALLOWED_SAMPLERS.has(body.sampler)
        ? body.sampler
        : 'k_euler_ancestral';

    // Strict 0-Anlas Opus Free limits: single image, <= 28 steps, <= 1,048,576 px (Normal size), no SMEA
    const requestedWidth = Math.round(Number(body.width) || 1216);
    const requestedHeight = Math.round(Number(body.height) || 832);
    const width = Math.min(1216, Math.max(512, Math.round(requestedWidth / 64) * 64));
    const height = Math.min(1216, Math.max(512, Math.round(requestedHeight / 64) * 64));

    if (width * height > 1048576) {
      res.status(400).json({
        error:
          'Résolution bloquée pour protéger tes Anlas : reste à 1024×1024, 1216×832 ou 832×1216 maximum (0 Anlas sur Opus).',
      });
      return;
    }

    const steps = Math.min(28, Math.max(10, Math.round(Number(body.steps) || 28)));
    const scale = Math.min(10, Math.max(1, Number(body.scale) || 5.0));
    const seedInput = Number(body.seed);
    const seed =
      Number.isFinite(seedInput) && seedInput >= 0
        ? Math.floor(seedInput)
        : Math.floor(Math.random() * 2147483647);

    if (!rawToken || rawToken.length < 10) {
      res.status(400).json({
        error: 'Token NovelAI manquant ou invalide. Colle ton token API persistant NovelAI (pst-...).',
      });
      return;
    }

    if (!prompt || prompt.length > 3000) {
      res.status(400).json({
        error: 'Le prompt doit contenir entre 1 et 3000 caractères.',
      });
      return;
    }

    const isV4 = model.startsWith('nai-diffusion-4');
    const parameters: Record<string, unknown> = {
      params_version: isV4 ? 3 : 1,
      width,
      height,
      scale,
      sampler,
      steps,
      n_samples: 1,
      ucPreset: 0,
      qualityToggle: true,
      sm: false,
      sm_dyn: false,
      dynamic_thresholding: false,
      controlnet_strength: 1,
      legacy: false,
      add_original_image: true,
      cfg_rescale: 0,
      noise_schedule: isV4 ? 'karras' : 'native',
      seed,
      uc: negativePrompt,
    };

    if (isV4) {
      parameters.v4_prompt = {
        caption: {
          base_caption: prompt,
          char_captions: [],
        },
        use_coords: false,
        use_order: true,
      };
      parameters.v4_negative_prompt = {
        caption: {
          base_caption: negativePrompt,
          char_captions: [],
        },
        legacy_uc: false,
      };
    } else {
      parameters.prompt = prompt;
    }

    const payload = {
      input: prompt,
      model,
      action: 'generate',
      parameters,
    };

    try {
      const upstream = await fetch('https://image.novelai.net/ai/generate-image', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${rawToken}`,
          'Content-Type': 'application/json',
          Accept: '*/*',
        },
        body: JSON.stringify(payload),
      });

      if (!upstream.ok) {
        const errText = await upstream.text().catch(() => '');
        let friendly = `Erreur NovelAI (${upstream.status}).`;
        if (upstream.status === 401 || upstream.status === 403) {
          friendly = 'Token NovelAI refusé ou expiré. Vérifie ton Persistent API Token.';
        } else if (upstream.status === 402) {
          friendly = 'Solde Anlas insuffisant sur ce compte NovelAI pour cette résolution/étapes.';
        } else if (upstream.status === 429) {
          friendly = 'Trop de requêtes simultanées vers NovelAI. Patiente quelques secondes.';
        } else if (errText) {
          friendly = `Erreur NovelAI (${upstream.status}) : ${errText.slice(0, 180)}`;
        }
        res.status(upstream.status).json({ error: friendly });
        return;
      }

      const arrayBuf = await upstream.arrayBuffer();
      const zip = await JSZip.loadAsync(arrayBuf);
      const imageEntry = Object.values(zip.files).find(
        (f) => !f.dir && /\.(png|jpg|jpeg|webp)$/i.test(f.name)
      );

      if (!imageEntry) {
        res.status(502).json({ error: 'Aucune image trouvée dans la réponse NovelAI.' });
        return;
      }

      const base64 = await imageEntry.async('base64');
      const mime = imageEntry.name.toLowerCase().endsWith('.jpg') ? 'image/jpeg' : 'image/png';

      res.json({
        imageDataUrl: `data:${mime};base64,${base64}`,
        seed,
        model,
      });
    } catch {
      res.status(502).json({
        error: 'Impossible de joindre image.novelai.net pour le moment.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Astoria Studio server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
