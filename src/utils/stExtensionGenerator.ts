import JSZip from 'jszip';
import { THEME_PRESETS } from '../data/presets';
import {
  ChatLayoutId,
  ComfortSettings,
  ExtensionMeta,
  ThemeId,
  ThemePalette,
} from '../types/theme';

export interface ExtensionBundleInput {
  meta: ExtensionMeta;
  activeTheme: ThemeId;
  activeLayout: ChatLayoutId;
  comfort: ComfortSettings;
  customThemes: Record<ThemeId, ThemePalette>;
  botAvatarUrl: string;
  userAvatarUrl: string;
}

export function generateManifestJson(meta: ExtensionMeta): string {
  return JSON.stringify(
    {
      display_name: meta.extensionName || 'Astoria Eye-Comfort Theme',
      loading_order: 12,
      requires: [],
      optional: [],
      js: 'index.js',
      css: 'style.css',
      author: meta.author || 'Astoria Studio',
      version: meta.version || '1.2.1',
      homePage:
        meta.homePage?.trim() || 'https://github.com/your-username/SillyTavern-AstoriaTheme',
      auto_update: true,
    },
    null,
    2
  );
}

export function generateSettingsHtml(): string {
  return `<div id="astoria-theme-settings" class="astoria-settings-panel">
  <div class="inline-drawer">
    <div class="inline-drawer-toggle inline-drawer-header">
      <b>Astoria Theme · Portraits &amp; Confort Visuel</b>
      <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
    </div>
    <div class="inline-drawer-content">
      <div class="astoria-panel-section">
        <div class="astoria-section-title">1. Thème visuel &amp; UI Theme SillyTavern</div>
        <div class="astoria-setting-group">
          <label for="astoria-theme-select">Ambiance active</label>
          <select id="astoria-theme-select" class="text_pole">
            <option value="nebula">Nébuleuse Nocturne (Sci-Fi Indigo)</option>
            <option value="amber">Station Orbitale Ambre (Zéro lumière bleue)</option>
            <option value="crimson">Sanctuaire Écarlate (Dark Romance / BL)</option>
            <option value="emerald">Brume d'Émeraude (Serre Calme)</option>
          </select>
        </div>
        <button id="astoria-sync-uithemes" type="button" class="menu_button astoria-action-btn">
          <i class="fa-solid fa-swatchbook"></i>
          <span>Installer les 4 UI Themes dans SillyTavern</span>
        </button>
        <div id="astoria-sync-status" class="astoria-status-note"></div>
      </div>

      <div class="astoria-panel-section">
        <div class="astoria-section-title">2. Style des portraits &amp; messages RP</div>
        <div class="astoria-setting-group">
          <label for="astoria-layout-select">Mise en page (commandes : /echostyle, /whisperstyle...)</label>
          <select id="astoria-layout-select" class="text_pole">
            <option value="echo">Écho (Grand Portrait Visual Novel)</option>
            <option value="whisper">Whisper (Portrait fondu en coin)</option>
            <option value="ripple">Ripple (Colonne portrait pleine hauteur)</option>
            <option value="tide">Tide (Bulles RP droite/gauche)</option>
            <option value="hush">Hush (Roman épuré sans grand portrait)</option>
          </select>
        </div>
        <div class="astoria-setting-checkboxes">
          <label class="checkbox_label">
            <input id="astoria-corner-ornaments" type="checkbox" />
            <span>Ornements d'angles CSS (cadres sci-fi délicats)</span>
          </label>
        </div>
      </div>

      <div class="astoria-panel-section">
        <div class="astoria-section-title">3. Transparence &amp; Background</div>
        <div class="astoria-setting-group">
          <label for="astoria-bubble-alpha">
            Opacité des box de chat (<span id="astoria-bubble-alpha-val">42</span>%)
          </label>
          <input id="astoria-bubble-alpha" type="range" min="10" max="90" step="1" class="neo-range-slider" />
        </div>
        <div class="astoria-setting-group">
          <label for="astoria-bg-dim">
            Voile sur le fond (<span id="astoria-bg-dim-val">0</span>%)
          </label>
          <input id="astoria-bg-dim" type="range" min="0" max="85" step="1" class="neo-range-slider" />
        </div>
        <div class="astoria-setting-group">
          <label for="astoria-blur">
            Flou de verre des box (<span id="astoria-blur-val">8</span>px)
          </label>
          <input id="astoria-blur" type="range" min="0" max="20" step="1" class="neo-range-slider" />
        </div>
        <div class="astoria-setting-checkboxes">
          <label class="checkbox_label">
            <input id="astoria-apply-bg" type="checkbox" />
            <span>Remplacer mon background SillyTavern par celui du thème</span>
          </label>
        </div>
      </div>

      <div class="astoria-panel-section">
        <div class="astoria-section-title">4. Confort yeux sensibles &amp; Typographie RP</div>
        <div class="astoria-setting-group">
          <label for="astoria-warmth">
            Filtre anti-lumière bleue (<span id="astoria-warmth-val">4</span>%)
          </label>
          <input id="astoria-warmth" type="range" min="0" max="30" step="1" class="neo-range-slider" />
        </div>
        <div class="astoria-setting-group">
          <label for="astoria-font-size">
            Taille du texte RP (<span id="astoria-font-size-val">15.5</span>px)
          </label>
          <input id="astoria-font-size" type="range" min="13.5" max="19" step="0.5" class="neo-range-slider" />
        </div>
        <div class="astoria-setting-checkboxes">
          <label class="checkbox_label">
            <input id="astoria-dialogue-highlight" type="checkbox" />
            <span>Contraste doux dialogues / narration / citations</span>
          </label>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

export function generateThemePresetJson(theme: ThemePalette): string {
  return JSON.stringify(
    {
      name: `Astoria — ${theme.name}`,
      main_text_color: theme.textPrimary,
      italics_text_color: theme.textNarration,
      quote_text_color: theme.textDialogue,
      blur_tint_color: `rgba(${theme.bgRgb}, 0.68)`,
      chat_tint_color: 'rgba(0, 0, 0, 0)',
      user_mes_blur_tint_color: `rgba(${theme.userRgb}, 0.42)`,
      bot_mes_blur_tint_color: `rgba(${theme.bgRgb}, 0.42)`,
      shadow_color: 'rgba(0, 0, 0, 0.35)',
      border_color: theme.borderSubtle,
      underline_color: theme.accent,
      blur_strength: 8,
      shadow_width: 1,
      font_scale: 1,
      chat_display: 0,
      no_shadows: false,
      chat_width: 66,
      avatar_style: 1,
      waifuMode: false,
      custom_css: `#preloader { background: rgba(${theme.bgRgb}, 0.96) !important; }\n#preloader .load-spinner, .load-spinner { background: transparent !important; border: none !important; box-shadow: none !important; color: ${theme.textPrimary} !important; }\n#preloader .fa-gear, #preloader .fa-cog, .load-spinner i { color: ${theme.accent} !important; }\n#sheld, #chat { background: transparent !important; }`,
    },
    null,
    2
  );
}

export function generateIndexJs(input: ExtensionBundleInput): string {
  const presetsPayload = Object.values(input.customThemes).map((t) => ({
    id: t.id,
    name: `Astoria — ${t.name}`,
    bgRgb: t.bgRgb,
    userRgb: t.userRgb,
    textPrimary: t.textPrimary,
    textNarration: t.textNarration,
    textDialogue: t.textDialogue,
    accent: t.accent,
    borderSubtle: t.borderSubtle,
    json: JSON.parse(generateThemePresetJson(t)),
  }));

  return `// @ts-nocheck
import { extension_settings, getContext } from '../../../extensions.js';
import { saveSettingsDebounced } from '../../../../script.js';

const EXTENSION_NAME = 'AstoriaTheme';
const EXTENSION_FOLDER = new URL('.', import.meta.url).pathname;

const ASTORIA_THEMES = ${JSON.stringify(presetsPayload, null, 2)};

const DEFAULT_SETTINGS = {
  enabled: true,
  theme: ${JSON.stringify(input.activeTheme)},
  layout: ${JSON.stringify(input.activeLayout)},
  bgDimOpacity: ${Math.round(input.comfort.bgDimOpacity * 100)},
  bubbleAlpha: ${Math.round(input.comfort.bubbleOpacity * 100)},
  warmthFilter: ${input.comfort.warmthFilter},
  fontSize: ${input.comfort.fontSize},
  lineHeight: ${input.comfort.lineHeight},
  blurStrength: ${input.comfort.blurStrength},
  dialogueHighlight: ${input.comfort.highReadabilityDialogue},
  applyBundledBackground: ${!input.comfort.preserveUserBackground},
  showCornerOrnaments: ${input.comfort.showCornerOrnaments},
};

const THEME_BACKGROUNDS = {
  nebula: 'assets/backgrounds/nebula.jpg',
  amber: 'assets/backgrounds/amber.jpg',
  crimson: 'assets/backgrounds/crimson.jpg',
  emerald: 'assets/backgrounds/emerald.jpg',
};

function getSettings() {
  if (!extension_settings[EXTENSION_NAME]) {
    extension_settings[EXTENSION_NAME] = { ...DEFAULT_SETTINGS };
  }
  for (const [key, val] of Object.entries(DEFAULT_SETTINGS)) {
    if (extension_settings[EXTENSION_NAME][key] === undefined) {
      extension_settings[EXTENSION_NAME][key] = val;
    }
  }
  return extension_settings[EXTENSION_NAME];
}

function getActiveThemeMeta(themeId) {
  return ASTORIA_THEMES.find((t) => t.id === themeId) || ASTORIA_THEMES[0];
}

function syncNativeSmartThemeVars(themeMeta, settings) {
  const root = document.documentElement;
  const alpha = Math.min(0.9, Math.max(0.1, (settings.bubbleAlpha ?? 42) / 100));
  const panelAlpha = Math.min(0.92, alpha + 0.24);

  root.style.setProperty('--SmartThemeBodyColor', themeMeta.textPrimary);
  root.style.setProperty('--SmartThemeEmColor', themeMeta.textNarration);
  root.style.setProperty('--SmartThemeQuoteColor', themeMeta.textDialogue);
  root.style.setProperty('--SmartThemeBlurTintColor', \`rgba(\${themeMeta.bgRgb}, \${panelAlpha.toFixed(2)})\`);
  root.style.setProperty('--SmartThemeChatTintColor', 'rgba(0, 0, 0, 0)');
  root.style.setProperty('--SmartThemeBorderColor', themeMeta.borderSubtle);
  root.style.setProperty('--SmartThemeUnderlineColor', themeMeta.accent);
  root.style.setProperty('--SmartThemeFontSize', \`\${settings.fontSize}px\`);
  root.style.setProperty('--SmartThemeBlurStrength', \`\${settings.blurStrength}px\`);
}

function applyAstoriaTheme() {
  const settings = getSettings();
  const root = document.documentElement;
  const themeMeta = getActiveThemeMeta(settings.theme);

  // Supprimer toute ancienne barre HUD si présente
  const legacyHud = document.getElementById('astoria-orbital-hud');
  if (legacyHud) legacyHud.remove();

  root.setAttribute('data-astoria-theme', settings.theme);
  root.setAttribute('data-astoria-layout', settings.layout);
  root.setAttribute('data-astoria-dialogue', settings.dialogueHighlight ? 'enhanced' : 'standard');
  root.setAttribute('data-astoria-ornaments', settings.showCornerOrnaments ? 'on' : 'off');

  const dimDecimal = Math.min(0.85, Math.max(0, (settings.bgDimOpacity ?? 0) / 100));
  const bubbleDecimal = Math.min(0.9, Math.max(0.1, (settings.bubbleAlpha ?? 42) / 100));

  root.style.setProperty('--astoria-bg-dim', dimDecimal.toFixed(2));
  root.style.setProperty('--astoria-bubble-alpha', bubbleDecimal.toFixed(2));
  root.style.setProperty('--astoria-panel-alpha', Math.min(0.92, bubbleDecimal + 0.24).toFixed(2));
  root.style.setProperty('--astoria-warmth', \`\${settings.warmthFilter}%\`);
  root.style.setProperty('--astoria-font-size', \`\${settings.fontSize}px\`);
  root.style.setProperty('--astoria-line-height', String(settings.lineHeight));
  root.style.setProperty('--astoria-blur', \`\${settings.blurStrength}px\`);

  syncNativeSmartThemeVars(themeMeta, settings);

  if (settings.applyBundledBackground) {
    const relPath = THEME_BACKGROUNDS[settings.theme] || THEME_BACKGROUNDS.nebula;
    const bgUrl = \`\${EXTENSION_FOLDER}\${relPath}\`;
    root.style.setProperty('--astoria-bg-image', \`url("\${bgUrl}")\`);
    root.classList.add('astoria-bundled-bg');
  } else {
    root.classList.remove('astoria-bundled-bg');
    root.style.removeProperty('--astoria-bg-image');
  }
}

async function installUiThemesToSillyTavern(forceNotify = false) {
  const ctx = getContext?.();
  const statusEl = document.getElementById('astoria-sync-status');
  if (!ctx?.getRequestHeaders) return;

  try {
    const headers = ctx.getRequestHeaders();
    const listRes = await fetch('/api/themes/list', { headers });
    const existing = listRes.ok ? await listRes.json() : [];
    const existingNames = new Set(
      Array.isArray(existing) ? existing.map((t) => (typeof t === 'string' ? t : t?.name)) : []
    );

    let savedCount = 0;
    for (const theme of ASTORIA_THEMES) {
      if (!forceNotify && existingNames.has(theme.name)) continue;
      const saveRes = await fetch('/api/themes/save', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(theme.json),
      });
      if (saveRes.ok) savedCount++;
    }

    if (statusEl) {
      statusEl.textContent =
        savedCount > 0
          ? \`\${savedCount} UI Themes Astoria ajoutés dans Paramètres → UI Theme !\`
          : 'Les 4 UI Themes Astoria sont déjà présents dans SillyTavern.';
    }
  } catch {
    if (statusEl && forceNotify) {
      statusEl.textContent = 'Impossible de joindre /api/themes/save.';
    }
  }
}

async function initSettingsUI() {
  const settings = getSettings();
  const container =
    document.getElementById('extensions_settings2') ||
    document.getElementById('extensions_settings');
  if (!container) return;

  try {
    const response = await fetch(\`\${EXTENSION_FOLDER}settings.html\`);
    if (!response.ok) return;
    const html = await response.text();
    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    container.appendChild(wrapper);

    const bindRange = (id, valId, key) => {
      const input = document.getElementById(id);
      const val = document.getElementById(valId);
      if (!input || !val) return;
      input.value = String(settings[key]);
      val.textContent = String(settings[key]);
      input.addEventListener('input', (e) => {
        settings[key] = Number(e.target.value);
        val.textContent = String(settings[key]);
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    };

    const bindCheck = (id, key) => {
      const cb = document.getElementById(id);
      if (!cb) return;
      cb.checked = Boolean(settings[key]);
      cb.addEventListener('change', (e) => {
        settings[key] = e.target.checked;
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    };

    const themeSelect = document.getElementById('astoria-theme-select');
    if (themeSelect) {
      themeSelect.value = settings.theme;
      themeSelect.addEventListener('change', (e) => {
        settings.theme = e.target.value;
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }

    const layoutSelect = document.getElementById('astoria-layout-select');
    if (layoutSelect) {
      layoutSelect.value = settings.layout;
      layoutSelect.addEventListener('change', (e) => {
        settings.layout = e.target.value;
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }

    bindRange('astoria-bubble-alpha', 'astoria-bubble-alpha-val', 'bubbleAlpha');
    bindRange('astoria-bg-dim', 'astoria-bg-dim-val', 'bgDimOpacity');
    bindRange('astoria-blur', 'astoria-blur-val', 'blurStrength');
    bindRange('astoria-warmth', 'astoria-warmth-val', 'warmthFilter');
    bindRange('astoria-font-size', 'astoria-font-size-val', 'fontSize');

    bindCheck('astoria-dialogue-highlight', 'dialogueHighlight');
    bindCheck('astoria-apply-bg', 'applyBundledBackground');
    bindCheck('astoria-corner-ornaments', 'showCornerOrnaments');

    const syncBtn = document.getElementById('astoria-sync-uithemes');
    if (syncBtn) {
      syncBtn.addEventListener('click', () => installUiThemesToSillyTavern(true));
    }
  } catch (err) {
    console.warn('[AstoriaTheme] Erreur settings.html', err);
  }
}

function setLayoutCmd(layoutId) {
  const settings = getSettings();
  settings.layout = layoutId;
  const layoutSelect = document.getElementById('astoria-layout-select');
  if (layoutSelect) layoutSelect.value = layoutId;
  applyAstoriaTheme();
  saveSettingsDebounced();
  return \`Style Astoria appliqué : \${layoutId}\`;
}

jQuery(async () => {
  applyAstoriaTheme();
  await initSettingsUI();
  await installUiThemesToSillyTavern(false);

  const ctx = getContext?.();

  if (ctx?.registerSlashCommand) {
    ctx.registerSlashCommand(
      'astoria',
      (_args, value) => {
        const clean = String(value || '').trim().toLowerCase();
        const settings = getSettings();
        if (['nebula', 'amber', 'crimson', 'emerald'].includes(clean)) {
          settings.theme = clean;
          const sel = document.getElementById('astoria-theme-select');
          if (sel) sel.value = clean;
          applyAstoriaTheme();
          saveSettingsDebounced();
          return \`Thème Astoria appliqué : \${clean}\`;
        }
        return 'Usage : /astoria nebula | amber | crimson | emerald';
      },
      [],
      'Changer rapidement le thème visuel Astoria',
      true,
      true
    );

    [
      ['echostyle', 'echo', 'Style Écho (Grand Portrait)'],
      ['whisperstyle', 'whisper', 'Style Whisper (Portrait Fondu)'],
      ['ripplestyle', 'ripple', 'Style Ripple (Panneau Latéral)'],
      ['tidestyle', 'tide', 'Style Tide (Bulles RP)'],
      ['hushstyle', 'hush', 'Style Hush (Roman Épuré)'],
    ].forEach(([cmd, id, desc]) => {
      ctx.registerSlashCommand(cmd, () => setLayoutCmd(id), [], desc, true, true);
    });
  }
});
`;
}

function buildThemeCssVars(theme: ThemePalette): string {
  return `  --astoria-base: ${theme.bgBase};
  --astoria-base-rgb: ${theme.bgRgb};
  --astoria-user-rgb: ${theme.userRgb};
  --astoria-surface: ${theme.bgSurface};
  --astoria-surface-elevated: ${theme.bgSurfaceElevated};
  --astoria-text: ${theme.textPrimary};
  --astoria-text-muted: ${theme.textSecondary};
  --astoria-narration: ${theme.textNarration};
  --astoria-dialogue: ${theme.textDialogue};
  --astoria-accent: ${theme.accent};
  --astoria-accent-soft: ${theme.accentSoft};
  --astoria-user-accent: ${theme.userAccent};
  --astoria-bot-accent: ${theme.botAccent};
  --astoria-border: ${theme.borderSubtle};

  --SmartThemeBodyColor: var(--astoria-text);
  --SmartThemeEmColor: var(--astoria-narration);
  --SmartThemeQuoteColor: var(--astoria-dialogue);
  --SmartThemeBlurTintColor: rgba(var(--astoria-base-rgb), var(--astoria-panel-alpha));
  --SmartThemeChatTintColor: rgba(0, 0, 0, 0);
  --SmartThemeBorderColor: var(--astoria-border);
  --SmartThemeShadowColor: rgba(0, 0, 0, 0.35);
  --SmartThemeUnderlineColor: var(--astoria-accent);`;
}

export function generateStyleCss(input: ExtensionBundleInput): string {
  const t = input.customThemes;
  const active = t[input.activeTheme] || THEME_PRESETS.nebula;

  return `/* ==========================================================================
   ${input.meta.extensionName || 'Astoria Eye-Comfort Theme'} — Full SillyTavern Extension
   Inspiré de MoonlitEchoesTheme · Grands Portraits Visual Novel, Transparence & Yeux Doux
   ========================================================================== */

:root {
  --astoria-bg-dim: ${input.comfort.bgDimOpacity.toFixed(2)};
  --astoria-bubble-alpha: ${input.comfort.bubbleOpacity.toFixed(2)};
  --astoria-panel-alpha: ${Math.min(0.92, input.comfort.bubbleOpacity + 0.24).toFixed(2)};
  --astoria-warmth: ${input.comfort.warmthFilter}%;
  --astoria-font-size: ${input.comfort.fontSize}px;
  --astoria-line-height: ${input.comfort.lineHeight};
  --astoria-blur: ${input.comfort.blurStrength}px;
${buildThemeCssVars(active)}
}

:root[data-astoria-theme="nebula"] {
${buildThemeCssVars(t.nebula)}
}

:root[data-astoria-theme="amber"] {
${buildThemeCssVars(t.amber)}
}

:root[data-astoria-theme="crimson"] {
${buildThemeCssVars(t.crimson)}
}

:root[data-astoria-theme="emerald"] {
${buildThemeCssVars(t.emerald)}
}

/* --------------------------------------------------------------------------
   1. FOND D'ÉCRAN SILLYTAVERN 100% INTACT & ZERO BOX QUI RÉDUIT LA VISIBILITÉ
   -------------------------------------------------------------------------- */
html {
  background-color: var(--astoria-base) !important;
  color: var(--astoria-text) !important;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

body,
#sheld,
#chat,
#chat_wrapper,
#form_sheld {
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

#bg1,
#bg_custom {
  filter: sepia(var(--astoria-warmth));
}

html.astoria-bundled-bg #bg1,
html.astoria-bundled-bg #bg_custom {
  background-image: var(--astoria-bg-image) !important;
  background-size: cover !important;
  background-position: center center !important;
  background-attachment: fixed !important;
}

#bg1::after,
#bg_custom::after {
  content: "";
  position: fixed;
  inset: 0;
  background: rgba(8, 10, 15, var(--astoria-bg-dim));
  pointer-events: none;
  z-index: 0;
}

/* --------------------------------------------------------------------------
   2. BARRE SUPÉRIEURE & TIROIRS LATÉRAUX GLASSMORPHIQUES
   -------------------------------------------------------------------------- */
#top-bar {
  background: rgba(var(--astoria-base-rgb), var(--astoria-panel-alpha)) !important;
  backdrop-filter: blur(var(--astoria-blur)) !important;
  -webkit-backdrop-filter: blur(var(--astoria-blur)) !important;
  border-bottom: 1px solid var(--astoria-border) !important;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
}

#top-settings-holder .drawer-icon {
  color: var(--astoria-text-muted) !important;
  border: 1px solid transparent;
  border-radius: 10px;
  transition: color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease;
}

#top-settings-holder .drawer-icon:hover,
#top-settings-holder .drawer-icon.openIcon {
  color: var(--astoria-accent) !important;
  background: var(--astoria-accent-soft) !important;
  border-color: var(--astoria-border);
  transform: translateY(-1px);
}

.drawer-content,
#left-nav-panel,
#right-nav-panel,
#character_popup,
#shadow_popup {
  background: rgba(var(--astoria-base-rgb), var(--astoria-panel-alpha)) !important;
  backdrop-filter: blur(calc(var(--astoria-blur) + 5px)) !important;
  -webkit-backdrop-filter: blur(calc(var(--astoria-blur) + 5px)) !important;
  border: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
  border-radius: 16px !important;
}

.drawer-header,
.standoutHeader,
.inline-drawer-header {
  border-bottom: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
}

/* --------------------------------------------------------------------------
   3. ZONE DE CHAT, BOX GLASSMORPHIQUES & ORNEMENTS D'ANGLES
   -------------------------------------------------------------------------- */
#sheld {
  max-width: 1120px;
  margin: 0 auto;
}

#chat {
  padding: 16px 14px 30px !important;
  scrollbar-width: thin;
  scrollbar-color: var(--astoria-border) transparent;
}

#chat .mes {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 16px;
  margin: 0 0 16px 0 !important;
  padding: 16px 20px !important;
  border-radius: 16px !important;
  border: 1px solid var(--astoria-border) !important;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0) 42%),
    rgba(var(--astoria-base-rgb), var(--astoria-bubble-alpha)) !important;
  backdrop-filter: blur(var(--astoria-blur)) !important;
  -webkit-backdrop-filter: blur(var(--astoria-blur)) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 10px 28px rgba(0, 0, 0, 0.2);
  overflow: visible !important;
  transition: border-color 180ms ease, transform 180ms ease;
}

#chat .mes > .swipe_left,
#chat .mes > .swipe_right {
  flex: 0 0 auto;
}

#chat .mes > :not(.mesAvatarWrapper):not(.mes_block):not(.swipe_left):not(.swipe_right):not(.lastInContext) {
  flex: 1 0 100%;
  max-width: 100%;
  min-width: 0;
  height: auto;
}

#chat .mes[is_user="true"] {
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 42%),
    rgba(var(--astoria-user-rgb), var(--astoria-bubble-alpha)) !important;
  border-color: color-mix(in srgb, var(--astoria-user-accent) 34%, transparent) !important;
}

#chat .mes[is_user="false"]:not([is_system="true"]) {
  border-color: color-mix(in srgb, var(--astoria-bot-accent) 26%, transparent) !important;
}

#chat .mes[is_system="true"] {
  background: rgba(var(--astoria-base-rgb), calc(var(--astoria-bubble-alpha) * 0.8)) !important;
  border-style: dashed !important;
  color: var(--astoria-text-muted) !important;
}

/* Ornements CSS d'angles subtils */
:root[data-astoria-ornaments="on"] #chat .mes::before,
:root[data-astoria-ornaments="on"] #chat .mes::after,
:root[data-astoria-ornaments="on"] #send_form::before,
:root[data-astoria-ornaments="on"] #send_form::after {
  content: "";
  position: absolute;
  width: 13px;
  height: 13px;
  pointer-events: none;
  opacity: 0.72;
  z-index: 2;
}

:root[data-astoria-ornaments="on"] #chat .mes::before,
:root[data-astoria-ornaments="on"] #send_form::before {
  top: 7px;
  left: 7px;
  border-top: 1.5px solid var(--astoria-accent);
  border-left: 1.5px solid var(--astoria-accent);
  border-top-left-radius: 4px;
}

:root[data-astoria-ornaments="on"] #chat .mes::after,
:root[data-astoria-ornaments="on"] #send_form::after {
  bottom: 7px;
  right: 7px;
  border-bottom: 1.5px solid var(--astoria-accent);
  border-right: 1.5px solid var(--astoria-accent);
  border-bottom-right-radius: 4px;
}

:root[data-astoria-ornaments="on"] #chat .mes[is_user="true"]::before,
:root[data-astoria-ornaments="on"] #chat .mes[is_user="true"]::after {
  border-color: var(--astoria-user-accent);
}

:root[data-astoria-ornaments="on"] #chat .mes[is_user="false"]::before,
:root[data-astoria-ornaments="on"] #chat .mes[is_user="false"]::after {
  border-color: var(--astoria-bot-accent);
}

/* --------------------------------------------------------------------------
   4. LES 5 STYLES MOONLIT-ECHOES : ECHO, WHISPER, RIPPLE, TIDE, HUSH
   -------------------------------------------------------------------------- */

/* --- Base Avatars --- */
#chat .mes .mesAvatarWrapper {
  flex-shrink: 0;
}

#chat .mes .avatar img,
.avatar img {
  object-fit: cover !important;
  border: 1.5px solid var(--astoria-border) !important;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
}

#chat .mes[is_user="true"] .avatar img {
  border-color: var(--astoria-user-accent) !important;
}

#chat .mes[is_user="false"] .avatar img {
  border-color: var(--astoria-bot-accent) !important;
}

/* 4A. ECHO : Grands portraits verticaux Visual Novel avec fondu doux */
:root[data-astoria-layout="echo"] #chat .mes .avatar {
  width: 108px !important;
  height: 168px !important;
}

:root[data-astoria-layout="echo"] #chat .mes .avatar img {
  width: 108px !important;
  height: 168px !important;
  border-radius: 12px !important;
  -webkit-mask-image: linear-gradient(to bottom, #000 76%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 76%, transparent 100%);
}

/* 4B. WHISPER : Portrait en coin subtilement fondu dans la carte */
:root[data-astoria-layout="whisper"] #chat .mes {
  padding-left: 18px !important;
}

:root[data-astoria-layout="whisper"] #chat .mes .avatar {
  width: 96px !important;
  height: 128px !important;
  margin: -16px 4px 0 -18px !important;
}

:root[data-astoria-layout="whisper"] #chat .mes .avatar img {
  width: 96px !important;
  height: 128px !important;
  border: none !important;
  border-radius: 14px 0 0 0 !important;
  -webkit-mask-image: linear-gradient(135deg, rgba(0, 0, 0, 0.95) 36%, rgba(0, 0, 0, 0) 96%);
  mask-image: linear-gradient(135deg, rgba(0, 0, 0, 0.95) 36%, rgba(0, 0, 0, 0) 96%);
}

/* 4C. RIPPLE : Colonne portrait pleine hauteur côté carte */
:root[data-astoria-layout="ripple"] #chat .mes {
  padding: 0 !important;
  align-items: stretch !important;
}

:root[data-astoria-layout="ripple"] #chat .mes .mesAvatarWrapper {
  padding: 0 !important;
  margin: 0 !important;
  display: flex;
}

:root[data-astoria-layout="ripple"] #chat .mes .avatar {
  width: 118px !important;
  height: auto !important;
  min-height: 170px !important;
}

:root[data-astoria-layout="ripple"] #chat .mes .avatar img {
  width: 118px !important;
  height: 100% !important;
  min-height: 170px !important;
  border: none !important;
  border-right: 1px solid var(--astoria-border) !important;
  border-radius: 15px 0 0 15px !important;
}

:root[data-astoria-layout="ripple"] #chat .mes .mes_block {
  padding: 16px 20px !important;
}

:root[data-astoria-layout="ripple"] #chat .mes > :not(.mesAvatarWrapper):not(.mes_block):not(.swipe_left):not(.swipe_right):not(.lastInContext) {
  padding: 0 20px 16px !important;
}

/* 4D. TIDE : Bulles RP asymétriques droite/gauche */
:root[data-astoria-layout="tide"] #chat .mes {
  max-width: 82% !important;
}

:root[data-astoria-layout="tide"] #chat .mes[is_user="true"] {
  margin-left: auto !important;
  flex-direction: row-reverse;
  border-bottom-right-radius: 4px !important;
}

:root[data-astoria-layout="tide"] #chat .mes[is_user="false"] {
  margin-right: auto !important;
  border-bottom-left-radius: 4px !important;
}

:root[data-astoria-layout="tide"] #chat .mes .avatar,
:root[data-astoria-layout="tide"] #chat .mes .avatar img {
  width: 50px !important;
  height: 50px !important;
  border-radius: 50% !important;
}

/* 4E. HUSH : Lecture roman centrée épurée */
:root[data-astoria-layout="hush"] #chat .mes {
  max-width: 800px !important;
  margin-left: auto !important;
  margin-right: auto !important;
  padding: 20px 26px !important;
}

:root[data-astoria-layout="hush"] #chat .mes .avatar,
:root[data-astoria-layout="hush"] #chat .mes .avatar img {
  width: 38px !important;
  height: 38px !important;
  border-radius: 8px !important;
}

/* --------------------------------------------------------------------------
   5. EN-TÊTE MESSAGE, ACTIONS, SWIPES & TYPOGRAPHIE RP
   -------------------------------------------------------------------------- */
#chat .mes .mes_block {
  flex: 1 1 0%;
  min-width: 180px;
  max-width: 100%;
  display: flex;
  flex-direction: column;
}

#chat .mes .ch_name {
  margin-bottom: 8px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

#chat .mes .name_text {
  font-weight: 600 !important;
  letter-spacing: 0.02em;
  color: var(--astoria-bot-accent) !important;
}

#chat .mes[is_user="true"] .name_text {
  color: var(--astoria-user-accent) !important;
}

#chat .mes .timestamp {
  color: var(--astoria-text-muted) !important;
  font-size: 0.76em !important;
  opacity: 0.8;
}

#chat .mes .mes_buttons {
  opacity: 0.62;
  transition: opacity 150ms ease;
}

#chat .mes:hover .mes_buttons {
  opacity: 1;
}

#chat .mes .mes_button,
.swipe_left,
.swipe_right {
  color: var(--astoria-text-muted) !important;
  border-radius: 7px;
  transition: color 150ms ease, background-color 150ms ease;
}

#chat .mes .mes_button:hover,
.swipe_left:hover,
.swipe_right:hover {
  color: var(--astoria-accent) !important;
  background: var(--astoria-accent-soft) !important;
}

.swipes-counter {
  color: var(--astoria-text-muted) !important;
  font-variant-numeric: tabular-nums;
}

#chat .mes .mes_text {
  font-size: var(--astoria-font-size) !important;
  line-height: var(--astoria-line-height) !important;
  color: var(--astoria-text) !important;
  max-width: 72ch;
}

#chat .mes .mes_text em,
#chat .mes .mes_text i {
  color: var(--astoria-narration) !important;
  font-style: italic;
}

:root[data-astoria-dialogue="enhanced"] #chat .mes .mes_text q {
  color: var(--astoria-dialogue) !important;
  font-weight: 500;
}

/* Protection complète des images et médias générés dans les messages (Opus Pro, /sd, etc.) */
#chat .mes .mes_media_wrapper:not(:empty) {
  display: flex !important;
  flex-wrap: wrap !important;
  align-items: flex-start;
  gap: 10px;
  margin-top: 10px;
  width: 100%;
  max-width: 100% !important;
  visibility: visible !important;
  opacity: 1 !important;
}

#chat .mes .mes_img_container,
#chat .mes .mes_video_container {
  display: inline-flex !important;
  flex-direction: column;
  position: relative;
  width: auto;
  max-width: 100% !important;
  height: auto !important;
  visibility: visible !important;
  opacity: 1 !important;
  border-radius: 10px;
  overflow: visible;
}

#chat .mes .mes_img,
#chat .mes .mes_img_container img,
#chat .mes .mes_media_wrapper img,
#chat .mes .mes_text img:not(.emoji),
#chat .mes .mes_block img:not(.emoji):not(.avatar img),
#chat .mes > img:not(.avatar img),
#chat .mes [class*="opus"] img,
#chat .mes [class*="image"] img {
  display: block !important;
  visibility: visible !important;
  opacity: 1 !important;
  position: relative;
  z-index: 1;
  max-width: 100% !important;
  max-height: 75vh;
  width: auto;
  height: auto !important;
  margin-top: 8px;
  border-radius: 10px;
  object-fit: contain;
}

#chat .mes .mes_text strong {
  color: var(--astoria-dialogue) !important;
  font-weight: 600;
}

#chat .mes .mes_text blockquote {
  border-left: 2px solid var(--astoria-accent) !important;
  background: var(--astoria-accent-soft) !important;
  padding: 8px 14px !important;
  border-radius: 0 8px 8px 0 !important;
  margin: 10px 0 !important;
}

#chat .mes .mes_text code,
#chat .mes .mes_text pre {
  background: rgba(8, 10, 14, 0.72) !important;
  border: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
  border-radius: 8px;
}

/* --------------------------------------------------------------------------
   6. FICHES PERSONNAGES, LOREBOOK, ZONE DE SAISIE & MODALES
   -------------------------------------------------------------------------- */
#send_form {
  position: relative;
  background: rgba(var(--astoria-base-rgb), var(--astoria-panel-alpha)) !important;
  backdrop-filter: blur(var(--astoria-blur)) !important;
  -webkit-backdrop-filter: blur(var(--astoria-blur)) !important;
  border: 1px solid var(--astoria-border) !important;
  border-radius: 16px !important;
  padding: 8px 12px !important;
  margin-bottom: 10px !important;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

#send_textarea {
  background: transparent !important;
  color: var(--astoria-text) !important;
  font-size: var(--astoria-font-size) !important;
  line-height: 1.55 !important;
  border: none !important;
}

#send_textarea::placeholder {
  color: var(--astoria-text-muted) !important;
  opacity: 0.72;
}

#send_but,
#options_button,
#extensionsMenuButton {
  color: var(--astoria-text-muted) !important;
  border-radius: 9px !important;
  transition: color 150ms ease, background-color 150ms ease;
}

#send_but:hover,
#options_button:hover,
#extensionsMenuButton:hover {
  color: var(--astoria-accent) !important;
  background: var(--astoria-accent-soft) !important;
}

.character_select,
.bogus_folder_select,
.world_entry,
.list-group-item {
  background: rgba(var(--astoria-base-rgb), 0.62) !important;
  border: 1px solid var(--astoria-border) !important;
  border-radius: 12px !important;
  color: var(--astoria-text) !important;
  transition: border-color 160ms ease, background-color 160ms ease, transform 160ms ease;
}

.character_select:hover,
.world_entry:hover {
  background: rgba(var(--astoria-base-rgb), 0.84) !important;
  border-color: var(--astoria-accent) !important;
  transform: translateY(-1px);
}

.character_select.is_fav .ch_name {
  color: var(--astoria-user-accent) !important;
}

.tag {
  background: var(--astoria-accent-soft) !important;
  border: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
  border-radius: 7px !important;
}

.popup,
.dialogue_popup,
dialog.popup {
  background: rgba(var(--astoria-base-rgb), 0.92) !important;
  backdrop-filter: blur(14px) !important;
  border: 1px solid var(--astoria-border) !important;
  border-radius: 16px !important;
  color: var(--astoria-text) !important;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55) !important;
}

.menu_button {
  background: rgba(var(--astoria-base-rgb), 0.72) !important;
  border: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
  border-radius: 9px !important;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.menu_button:hover {
  background: var(--astoria-accent-soft) !important;
  border-color: var(--astoria-accent) !important;
}

.menu_button.primary-button,
.popup-button-ok {
  background: var(--astoria-accent) !important;
  color: #0b0d12 !important;
  font-weight: 600;
}

input[type="text"],
input[type="number"],
input[type="search"],
input[type="password"],
select.text_pole,
textarea.text_pole,
.text_pole {
  background: rgba(8, 10, 16, 0.6) !important;
  border: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
  border-radius: 9px !important;
}

input.text_pole:focus,
textarea.text_pole:focus,
select.text_pole:focus {
  border-color: var(--astoria-accent) !important;
  outline: none !important;
}

.astoria-panel-section {
  padding: 10px 0;
  border-bottom: 1px solid var(--astoria-border);
}

.astoria-panel-section:last-child {
  border-bottom: none;
}

.astoria-section-title {
  font-size: 0.86em;
  font-weight: 600;
  color: var(--astoria-accent);
  margin-bottom: 8px;
}

.astoria-settings-panel .astoria-setting-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 10px;
}

.astoria-settings-panel .astoria-setting-checkboxes {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 6px;
}

.astoria-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px !important;
  font-size: 0.86em;
}

.astoria-status-note {
  margin-top: 6px;
  font-size: 0.82em;
  color: var(--astoria-accent);
}

/* --------------------------------------------------------------------------
   7. ÉCRAN DE CHARGEMENT INITIAL (#preloader / .load-spinner) SANS BOX LOURDE
   -------------------------------------------------------------------------- */
#preloader {
  background: radial-gradient(
    circle at 50% 42%,
    rgba(var(--astoria-base-rgb), 0.92) 0%,
    var(--astoria-base) 100%
  ) !important;
}

#preloader .load-spinner,
.load-spinner {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  color: var(--astoria-text) !important;
}

#preloader .fa-gear,
#preloader .fa-cog,
.load-spinner i {
  color: var(--astoria-accent) !important;
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--astoria-border);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--astoria-accent);
}

@media (max-width: 768px) {
  #chat .mes {
    padding: 13px 14px !important;
    gap: 12px !important;
    max-width: 100% !important;
  }
  :root[data-astoria-layout="echo"] #chat .mes .avatar,
  :root[data-astoria-layout="echo"] #chat .mes .avatar img {
    width: 78px !important;
    height: 124px !important;
  }
  :root[data-astoria-layout="whisper"] #chat .mes .avatar,
  :root[data-astoria-layout="whisper"] #chat .mes .avatar img {
    width: 74px !important;
    height: 104px !important;
  }
  :root[data-astoria-layout="ripple"] #chat .mes .avatar,
  :root[data-astoria-layout="ripple"] #chat .mes .avatar img {
    width: 82px !important;
    min-height: 130px !important;
  }
}
`;
}

export function generateReadmeMd(meta: ExtensionMeta): string {
  return `# ${meta.extensionName}

Extension de thème complète + UI Themes natifs pour **SillyTavern**, inspirée de *MoonlitEchoesTheme* et optimisée pour les yeux sensibles, le RP anime, la science-fiction et les backgrounds toujours visibles.

## Ce qui est inclus

- **4 UI Themes SillyTavern natifs** (installés automatiquement dans SillyTavern → *UI Theme*) : *Nébuleuse Nocturne*, *Station Orbitale Ambre* (zéro lumière bleue), *Sanctuaire Écarlate*, *Brume d'Émeraude*.
- **5 styles de portraits & messages (comme Moonlit Echoes)** :
  - **Écho** (\`/echostyle\`) : grands portraits verticaux Visual Novel avec fondu en dégradé.
  - **Whisper** (\`/whisperstyle\`) : portrait fondu dans le coin de chaque carte.
  - **Ripple** (\`/ripplestyle\`) : colonne portrait pleine hauteur.
  - **Tide** (\`/tidestyle\`) : bulles asymétriques droite/gauche.
  - **Hush** (\`/hushstyle\`) : mise en page roman large et épurée.
- **Zéro boîte dans le chat & background 100% visible** : aucune barre superflue dans le chat, aucun voile sombre par défaut, et des cartes translucides (42% par défaut, réglable de 10% à 90%).

## Installation sans Termux (avec mise à jour auto)

1. Dans SillyTavern → **Extensions → Install Extension**, colle l'URL de ce dépôt GitHub.
2. L'extension contient \`"auto_update": true\` dans \`manifest.json\`, donc SillyTavern la mettra à jour automatiquement.
`;
}

async function fetchAsUint8Array(url: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

export async function exportExtensionZip(input: ExtensionBundleInput): Promise<Blob> {
  const zip = new JSZip();
  const rootFolder = zip.folder('SillyTavern-AstoriaTheme');
  if (!rootFolder) {
    throw new Error('Impossible de créer la structure ZIP.');
  }

  rootFolder.file('manifest.json', generateManifestJson(input.meta));
  rootFolder.file('settings.html', generateSettingsHtml());
  rootFolder.file('index.js', generateIndexJs(input));
  rootFolder.file('style.css', generateStyleCss(input));
  rootFolder.file('README.md', generateReadmeMd(input.meta));

  const themesDir = rootFolder.folder('themes');
  if (themesDir) {
    (Object.values(input.customThemes) as ThemePalette[]).forEach((t) => {
      themesDir.file(`Astoria-${t.id}.json`, generateThemePresetJson(t));
    });
  }

  const bgDir = rootFolder.folder('assets/backgrounds');
  if (bgDir) {
    const bgEntries: Array<[ThemeId, string]> = [
      ['nebula', input.customThemes.nebula.defaultBackground],
      ['amber', input.customThemes.amber.defaultBackground],
      ['crimson', input.customThemes.crimson.defaultBackground],
      ['emerald', input.customThemes.emerald.defaultBackground],
    ];
    await Promise.all(
      bgEntries.map(async ([id, url]) => {
        const bytes = await fetchAsUint8Array(url);
        if (bytes) {
          bgDir.file(`${id}.jpg`, bytes);
        }
      })
    );
  }

  const avatarDir = rootFolder.folder('assets/avatars');
  if (avatarDir) {
    const botBytes = await fetchAsUint8Array(input.botAvatarUrl);
    if (botBytes) avatarDir.file('bot-avatar.jpg', botBytes);

    const userBytes = await fetchAsUint8Array(input.userAvatarUrl);
    if (userBytes) avatarDir.file('user-persona-avatar.jpg', userBytes);
  }

  return zip.generateAsync({ type: 'blob' });
}
