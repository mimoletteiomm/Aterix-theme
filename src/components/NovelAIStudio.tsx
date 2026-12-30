import React, { useState } from 'react';
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Loader2,
  ShieldCheck,
  Trash2,
  Upload,
  Wand2,
} from 'lucide-react';
import { NOVELAI_PROMPTS } from '../data/presets';
import {
  GeneratedAsset,
  NovelAIModelId,
  NovelAIPromptTemplate,
  ThemeId,
} from '../types/theme';

interface NovelAIStudioProps {
  activeThemeId: ThemeId;
  generatedAssets: GeneratedAsset[];
  onAddAsset: (asset: GeneratedAsset) => void;
  onAssignBackground: (themeId: ThemeId, dataUrl: string) => void;
  onAssignBotAvatar: (dataUrl: string) => void;
  onAssignUserAvatar: (dataUrl: string) => void;
}

export const NovelAIStudio: React.FC<NovelAIStudioProps> = ({
  activeThemeId,
  generatedAssets,
  onAddAsset,
  onAssignBackground,
  onAssignBotAvatar,
  onAssignUserAvatar,
}) => {
  // Token kept strictly in React memory (never persisted to localStorage or disk)
  const [token, setToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [autoPurgeToken, setAutoPurgeToken] = useState(true);

  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(NOVELAI_PROMPTS[0].id);
  const [model, setModel] = useState<NovelAIModelId>('nai-diffusion-4-5-full');
  const [prompt, setPrompt] = useState(NOVELAI_PROMPTS[0].prompt);
  const [negativePrompt, setNegativePrompt] = useState(NOVELAI_PROMPTS[0].negativePrompt);
  const [width, setWidth] = useState(NOVELAI_PROMPTS[0].width);
  const [height, setHeight] = useState(NOVELAI_PROMPTS[0].height);
  const [steps, setSteps] = useState(28);
  const [scale, setScale] = useState(5.0);
  const [category, setCategory] = useState<'background' | 'bot_avatar' | 'user_avatar'>(
    NOVELAI_PROMPTS[0].category
  );

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const applyTemplate = (tpl: NovelAIPromptTemplate) => {
    setSelectedTemplateId(tpl.id);
    setPrompt(tpl.prompt);
    setNegativePrompt(tpl.negativePrompt);
    setWidth(tpl.width);
    setHeight(tpl.height);
    setCategory(tpl.category);
    setErrorMsg(null);
  };

  const handleCopyPrompt = async (tpl: NovelAIPromptTemplate) => {
    try {
      await navigator.clipboard.writeText(tpl.prompt);
      setCopiedId(tpl.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleGenerate = async () => {
    setErrorMsg(null);
    setStatusMsg(null);

    if (!token.trim()) {
      setErrorMsg(
        "Colle d'abord ton Persistent API Token NovelAI (ou utilise l'importation locale si tu préfères générer directement sur novelai.net)."
      );
      return;
    }

    setIsGenerating(true);
    try {
      const res = await fetch('/api/novelai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: token.trim(),
          prompt,
          negativePrompt,
          model,
          width,
          height,
          steps,
          scale,
          sampler: 'k_euler_ancestral',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Échec de la génération NovelAI.');
        return;
      }

      const newAsset: GeneratedAsset = {
        id: `nai-${Date.now()}`,
        name:
          category === 'background'
            ? `Fond NovelAI (${width}×${height})`
            : category === 'bot_avatar'
              ? 'Avatar Bot NovelAI'
              : 'Avatar Persona NovelAI',
        category,
        dataUrl: data.imageDataUrl,
        source: 'novelai',
        seed: data.seed,
        model: data.model,
      };

      onAddAsset(newAsset);

      // Automatically apply to preview for immediate visual feedback
      if (category === 'background') {
        onAssignBackground(activeThemeId, data.imageDataUrl);
      } else if (category === 'bot_avatar') {
        onAssignBotAvatar(data.imageDataUrl);
      } else {
        onAssignUserAvatar(data.imageDataUrl);
      }

      if (autoPurgeToken) {
        setToken('');
        setStatusMsg(
          'Image générée, appliquée au thème et token effacé de la mémoire automatiquement.'
        );
      } else {
        setStatusMsg('Image générée avec succès et appliquée à l’aperçu SillyTavern.');
      }
    } catch {
      setErrorMsg('Erreur réseau lors de la communication avec le proxy NovelAI.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLocalUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    targetCategory: 'background' | 'bot_avatar' | 'user_avatar'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      if (!dataUrl.startsWith('data:image/')) return;
      const asset: GeneratedAsset = {
        id: `upload-${Date.now()}`,
        name: file.name,
        category: targetCategory,
        dataUrl,
        source: 'upload',
      };
      onAddAsset(asset);
      if (targetCategory === 'background') {
        onAssignBackground(activeThemeId, dataUrl);
      } else if (targetCategory === 'bot_avatar') {
        onAssignBotAvatar(dataUrl);
      } else {
        onAssignUserAvatar(dataUrl);
      }
      setStatusMsg(`Image « ${file.name} » importée et appliquée à l'aperçu.`);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left column: Ephemeral Token + Prompt Library */}
      <div className="lg:col-span-5 space-y-5">
        {/* Token Safety Panel */}
        <section className="p-5 rounded-2xl bg-[#12151E] border border-slate-400/15 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#E2E6F2] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6BA696]" />
                Token NovelAI Opus (Éphémère)
              </h2>
              <p className="text-xs text-[#949DB5] mt-1 leading-relaxed">
                Ton token reste uniquement en mémoire vive pour la requête vers NovelAI. Il n&apos;est
                jamais enregistré dans le navigateur, ni journalisé, ni écrit sur disque.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="relative">
              <input
                type={showToken ? 'text' : 'password'}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Colle ton Persistent API Token (pst-...)"
                autoComplete="off"
                className="w-full px-3.5 py-2.5 pr-20 rounded-xl bg-[#0B0D13] border border-slate-400/15 text-xs font-mono text-[#E2E6F2] placeholder:text-[#6B748C] focus:outline-none focus:border-[#6E9BC4]"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowToken((v) => !v)}
                  className="p-1.5 rounded-lg text-[#949DB5] hover:text-[#E2E6F2] cursor-pointer"
                  title={showToken ? 'Masquer' : 'Afficher'}
                >
                  {showToken ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
                {token && (
                  <button
                    type="button"
                    onClick={() => {
                      setToken('');
                      setStatusMsg('Token effacé de la mémoire.');
                    }}
                    className="p-1.5 rounded-lg text-[#C27E93] hover:bg-[#C27E93]/15 cursor-pointer"
                    title="Oublier le token immédiatement"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-[#949DB5] cursor-pointer">
              <input
                type="checkbox"
                checked={autoPurgeToken}
                onChange={(e) => setAutoPurgeToken(e.target.checked)}
                className="rounded accent-[#6E9BC4]"
              />
              <span>Supprimer automatiquement le token juste après la génération</span>
            </label>
          </div>

          <div className="pt-2 border-t border-slate-400/10 flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#949DB5] mr-1">Ou importer depuis ton PC :</span>
            <label className="px-3 py-1.5 rounded-lg bg-[#1A1E2B] hover:bg-[#23293A] border border-slate-400/15 text-xs text-[#DCE0EC] cursor-pointer inline-flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-[#6E9BC4]" />
              Fond
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleLocalUpload(e, 'background')}
              />
            </label>
            <label className="px-3 py-1.5 rounded-lg bg-[#1A1E2B] hover:bg-[#23293A] border border-slate-400/15 text-xs text-[#DCE0EC] cursor-pointer inline-flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-[#A193C9]" />
              Avatar Bot
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleLocalUpload(e, 'bot_avatar')}
              />
            </label>
            <label className="px-3 py-1.5 rounded-lg bg-[#1A1E2B] hover:bg-[#23293A] border border-slate-400/15 text-xs text-[#DCE0EC] cursor-pointer inline-flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-[#7CA8C8]" />
              Avatar Persona
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleLocalUpload(e, 'user_avatar')}
              />
            </label>
          </div>
        </section>

        {/* Prompt Templates */}
        <section className="p-5 rounded-2xl bg-[#12151E] border border-slate-400/15 space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-[#E2E6F2]">
              Modèles de prompts optimisés NovelAI Opus
            </h3>
            <p className="text-xs text-[#949DB5] mt-0.5">
              Clique sur un modèle pour le charger ou copie le prompt vers novelai.net.
            </p>
          </div>

          <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
            {NOVELAI_PROMPTS.map((tpl) => {
              const selected = tpl.id === selectedTemplateId;
              return (
                <div
                  key={tpl.id}
                  className={`p-3 rounded-xl border transition-colors ${
                    selected
                      ? 'bg-[#192030] border-[#6E9BC4]/50'
                      : 'bg-[#0E1118] border-slate-400/10 hover:border-slate-400/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => applyTemplate(tpl)}
                      className="text-left flex-1 cursor-pointer"
                    >
                      <div className="text-xs font-semibold text-[#E2E6F2]">{tpl.title}</div>
                      <div className="text-[11px] text-[#949DB5] mt-0.5">
                        {tpl.width}×{tpl.height} · {tpl.description}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyPrompt(tpl)}
                      className="p-1.5 rounded-lg text-[#949DB5] hover:text-[#E2E6F2] hover:bg-white/5 cursor-pointer shrink-0"
                      title="Copier le prompt"
                    >
                      {copiedId === tpl.id ? (
                        <Check className="w-3.5 h-3.5 text-[#6BA696]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Right column: Generation Controls + Gallery */}
      <div className="lg:col-span-7 space-y-5">
        <section className="p-5 rounded-2xl bg-[#12151E] border border-slate-400/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-[#E2E6F2]">
              Générateur d&apos;images NovelAI (Anime, Sci-Fi &amp; Avatars Yaoi)
            </h2>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value as NovelAIModelId)}
              className="px-3 py-1.5 rounded-lg bg-[#0B0D13] border border-slate-400/15 text-xs text-[#DCE0EC]"
            >
              <option value="nai-diffusion-4-5-full">NAI Diffusion V4.5 Full</option>
              <option value="nai-diffusion-4-5-curated">NAI Diffusion V4.5 Curated</option>
              <option value="nai-diffusion-4-full">NAI Diffusion V4 Full</option>
              <option value="nai-diffusion-3">NAI Diffusion V3 (Anime)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-[#949DB5] mb-1">Destination dans le thème</label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as 'background' | 'bot_avatar' | 'user_avatar')
                }
                className="w-full px-3 py-2 rounded-xl bg-[#0B0D13] border border-slate-400/15 text-xs text-[#DCE0EC]"
              >
                <option value="background">Fond d&apos;écran du thème actif</option>
                <option value="bot_avatar">Avatar du Bot</option>
                <option value="user_avatar">Avatar de ton Persona (M)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#949DB5] mb-1">Format (Opus gratuit ≤ 1024px)</label>
              <select
                value={`${width}x${height}`}
                onChange={(e) => {
                  const [w, h] = e.target.value.split('x').map(Number);
                  setWidth(w);
                  setHeight(h);
                }}
                className="w-full px-3 py-2 rounded-xl bg-[#0B0D13] border border-slate-400/15 text-xs text-[#DCE0EC]"
              >
                <option value="1216x832">1216 × 832 (Fond Paysage)</option>
                <option value="1024x1024">1024 × 1024 (Avatar Carré)</option>
                <option value="832x1216">832 × 1216 (Portrait Personnage)</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-[#949DB5] mb-1">Steps (max 28)</label>
                <input
                  type="number"
                  min={10}
                  max={28}
                  value={steps}
                  onChange={(e) => setSteps(Math.min(28, Math.max(10, Number(e.target.value) || 28)))}
                  className="w-full px-2.5 py-2 rounded-xl bg-[#0B0D13] border border-slate-400/15 text-xs font-mono text-[#DCE0EC]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#949DB5] mb-1">Scale</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  step={0.5}
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-full px-2.5 py-2 rounded-xl bg-[#0B0D13] border border-slate-400/15 text-xs font-mono text-[#DCE0EC]"
                />
              </div>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl bg-[#6BA696]/10 border border-[#6BA696]/25 text-xs text-[#B4DDD2]">
            Protection Opus 0 Anlas activée : 1 seule image par appel, 28 steps maximum, taille normale (≤ 1024×1024), sans SMEA ni img2img. Aucun Anlas ne sera dépensé.
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs text-[#949DB5] mb-1">Prompt positif</label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full p-3 rounded-xl bg-[#0B0D13] border border-slate-400/15 text-xs text-[#E2E6F2] leading-relaxed focus:outline-none focus:border-[#6E9BC4]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#949DB5] mb-1">Prompt négatif (UC)</label>
              <textarea
                rows={2}
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-[#0B0D13] border border-slate-400/15 text-xs text-[#949DB5] leading-relaxed focus:outline-none focus:border-[#6E9BC4]"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-[#C27E93]/12 border border-[#C27E93]/35 text-xs text-[#E5B8C6]">
              {errorMsg}
            </div>
          )}

          {statusMsg && (
            <div className="p-3 rounded-xl bg-[#6BA696]/12 border border-[#6BA696]/35 text-xs text-[#B4DDD2]">
              {statusMsg}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleGenerate}
              className="px-5 py-2.5 rounded-xl bg-[#6E9BC4] hover:bg-[#7CA8C8] disabled:opacity-60 text-[#0B0D12] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Génération via NovelAI en cours...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  Générer avec NovelAI Opus
                </>
              )}
            </button>
          </div>
        </section>

        {/* Generated / Imported Gallery */}
        <section className="p-5 rounded-2xl bg-[#12151E] border border-slate-400/15 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#E2E6F2]">
              Bibliothèque du pack ({generatedAssets.length})
            </h3>
            <span className="text-xs text-[#949DB5]">
              Toutes les images assignées sont incluses dans le ZIP
            </span>
          </div>

          {generatedAssets.length === 0 ? (
            <div className="py-8 text-center border border-dashed border-slate-400/15 rounded-xl text-xs text-[#949DB5] space-y-1.5">
              <ImageIcon className="w-6 h-6 mx-auto opacity-50" />
              <p>Le studio inclut déjà 6 illustrations anime &amp; sci-fi prêtes à l&apos;emploi.</p>
              <p>Génère avec NovelAI ou importe tes propres images pour les ajouter ici.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {generatedAssets.map((asset) => (
                <div
                  key={asset.id}
                  className="p-3 rounded-xl bg-[#0E1118] border border-slate-400/10 space-y-2.5"
                >
                  <img
                    src={asset.dataUrl}
                    alt={asset.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-36 object-cover rounded-lg border border-slate-400/10"
                  />
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#E2E6F2] truncate">{asset.name}</span>
                    <span className="text-[11px] text-[#949DB5] shrink-0">
                      {asset.source === 'novelai' ? 'NovelAI' : 'Import'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => onAssignBackground(activeThemeId, asset.dataUrl)}
                      className="px-2.5 py-1 rounded-lg bg-[#1A1E2B] hover:bg-[#23293A] text-[11px] text-[#DCE0EC] cursor-pointer"
                    >
                      Définir fond
                    </button>
                    <button
                      type="button"
                      onClick={() => onAssignBotAvatar(asset.dataUrl)}
                      className="px-2.5 py-1 rounded-lg bg-[#1A1E2B] hover:bg-[#23293A] text-[11px] text-[#DCE0EC] cursor-pointer"
                    >
                      Avatar Bot
                    </button>
                    <button
                      type="button"
                      onClick={() => onAssignUserAvatar(asset.dataUrl)}
                      className="px-2.5 py-1 rounded-lg bg-[#1A1E2B] hover:bg-[#23293A] text-[11px] text-[#DCE0EC] cursor-pointer"
                    >
                      Avatar Persona
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
