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
      version: meta.version || '1.0.0',
      homePage: meta.homePage?.trim() || 'https://github.com/your-username/SillyTavern-AstoriaTheme',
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
      <b>Astoria Theme &amp; Confort Visuel</b>
      <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
    </div>
    <div class="inline-drawer-content">
      <div class="astoria-setting-group">
        <label for="astoria-theme-select">Ambiance visuelle</label>
        <select id="astoria-theme-select" class="text_pole">
          <option value="nebula">Nébuleuse Nocturne (Sci-Fi Indigo)</option>
          <option value="amber">Station Orbitale Ambre (Zéro lumière bleue)</option>
          <option value="crimson">Sanctuaire Écarlate (Dark Romance / BL)</option>
          <option value="emerald">Brume d'Émeraude (Serre Calme)</option>
        </select>
      </div>

      <div class="astoria-setting-group">
        <label for="astoria-layout-select">Style des messages</label>
        <select id="astoria-layout-select" class="text_pole">
          <option value="echo">Écho (Cartes douces)</option>
          <option value="whisper">Murmure (Bulles RP droite/gauche)</option>
          <option value="chronicle">Chronique (Roman centré)</option>
          <option value="flux">Flux (Minimaliste continu)</option>
        </select>
      </div>

      <div class="astoria-setting-group">
        <label for="astoria-bg-dim">
          Voile d'assombrissement du fond (<span id="astoria-bg-dim-val">22</span>%)
        </label>
        <input id="astoria-bg-dim" type="range" min="0" max="85" step="1" class="neo-range-slider" />
      </div>

      <div class="astoria-setting-group">
        <label for="astoria-bubble-alpha">
          Opacité des bulles pour voir le fond (<span id="astoria-bubble-alpha-val">76</span>%)
        </label>
        <input id="astoria-bubble-alpha" type="range" min="35" max="95" step="1" class="neo-range-slider" />
      </div>

      <div class="astoria-setting-group">
        <label for="astoria-warmth">
          Filtre anti-lumière bleue (<span id="astoria-warmth-val">6</span>%)
        </label>
        <input id="astoria-warmth" type="range" min="0" max="30" step="1" class="neo-range-slider" />
      </div>

      <div class="astoria-setting-group">
        <label for="astoria-font-size">
          Taille du texte RP (<span id="astoria-font-size-val">15.5</span>px)
        </label>
        <input id="astoria-font-size" type="range" min="13.5" max="19" step="0.5" class="neo-range-slider" />
      </div>

      <div class="astoria-setting-group">
        <label for="astoria-blur">
          Flou des panneaux (<span id="astoria-blur-val">10</span>px)
        </label>
        <input id="astoria-blur" type="range" min="0" max="20" step="1" class="neo-range-slider" />
      </div>

      <div class="astoria-setting-checkboxes">
        <label class="checkbox_label">
          <input id="astoria-dialogue-highlight" type="checkbox" />
          <span>Contraste doux pour les dialogues (&laquo; &raquo; / &quot; &quot;)</span>
        </label>
        <label class="checkbox_label">
          <input id="astoria-apply-bg" type="checkbox" />
          <span>Remplacer mon fond SillyTavern par le fond du thème</span>
        </label>
      </div>
    </div>
  </div>
</div>`;
}

export function generateIndexJs(input: ExtensionBundleInput): string {
  return `// @ts-nocheck
import { extension_settings, getContext } from '../../../extensions.js';
import { saveSettingsDebounced } from '../../../../script.js';

const EXTENSION_NAME = 'AstoriaTheme';
const EXTENSION_FOLDER = new URL('.', import.meta.url).pathname;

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

function applyAstoriaTheme() {
  const settings = getSettings();
  const root = document.documentElement;

  root.setAttribute('data-astoria-theme', settings.theme);
  root.setAttribute('data-astoria-layout', settings.layout);
  root.setAttribute(
    'data-astoria-dialogue',
    settings.dialogueHighlight ? 'enhanced' : 'standard'
  );

  const dimDecimal = Math.min(0.85, Math.max(0, settings.bgDimOpacity / 100));
  const bubblePercent = Math.min(95, Math.max(35, settings.bubbleAlpha ?? 76));
  root.style.setProperty('--astoria-bg-dim', dimDecimal.toFixed(2));
  root.style.setProperty('--astoria-bubble-alpha', \`\${bubblePercent}%\`);
  root.style.setProperty('--astoria-warmth', \`\${settings.warmthFilter}%\`);
  root.style.setProperty('--astoria-font-size', \`\${settings.fontSize}px\`);
  root.style.setProperty('--astoria-line-height', String(settings.lineHeight));
  root.style.setProperty('--astoria-blur', \`\${settings.blurStrength}px\`);
  root.style.setProperty('--SmartThemeFontSize', \`\${settings.fontSize}px\`);
  root.style.setProperty('--SmartThemeBlurStrength', \`\${settings.blurStrength}px\`);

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

async function initSettingsUI() {
  const settings = getSettings();
  const container = document.getElementById('extensions_settings2') || document.getElementById('extensions_settings');
  if (!container) return;

  try {
    const response = await fetch(\`\${EXTENSION_FOLDER}settings.html\`);
    if (!response.ok) return;
    const html = await response.text();
    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    container.appendChild(wrapper);

    const themeSelect = document.getElementById('astoria-theme-select');
    const layoutSelect = document.getElementById('astoria-layout-select');
    const dimInput = document.getElementById('astoria-bg-dim');
    const dimVal = document.getElementById('astoria-bg-dim-val');
    const bubbleInput = document.getElementById('astoria-bubble-alpha');
    const bubbleVal = document.getElementById('astoria-bubble-alpha-val');
    const warmthInput = document.getElementById('astoria-warmth');
    const warmthVal = document.getElementById('astoria-warmth-val');
    const fontInput = document.getElementById('astoria-font-size');
    const fontVal = document.getElementById('astoria-font-size-val');
    const blurInput = document.getElementById('astoria-blur');
    const blurVal = document.getElementById('astoria-blur-val');
    const dialogueCb = document.getElementById('astoria-dialogue-highlight');
    const bgCb = document.getElementById('astoria-apply-bg');

    if (themeSelect) {
      themeSelect.value = settings.theme;
      themeSelect.addEventListener('change', (e) => {
        settings.theme = e.target.value;
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }

    if (layoutSelect) {
      layoutSelect.value = settings.layout;
      layoutSelect.addEventListener('change', (e) => {
        settings.layout = e.target.value;
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }

    if (dimInput && dimVal) {
      dimInput.value = String(settings.bgDimOpacity);
      dimVal.textContent = String(settings.bgDimOpacity);
      dimInput.addEventListener('input', (e) => {
        settings.bgDimOpacity = Number(e.target.value);
        dimVal.textContent = String(settings.bgDimOpacity);
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }

    if (bubbleInput && bubbleVal) {
      bubbleInput.value = String(settings.bubbleAlpha);
      bubbleVal.textContent = String(settings.bubbleAlpha);
      bubbleInput.addEventListener('input', (e) => {
        settings.bubbleAlpha = Number(e.target.value);
        bubbleVal.textContent = String(settings.bubbleAlpha);
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }

    if (warmthInput && warmthVal) {
      warmthInput.value = String(settings.warmthFilter);
      warmthVal.textContent = String(settings.warmthFilter);
      warmthInput.addEventListener('input', (e) => {
        settings.warmthFilter = Number(e.target.value);
        warmthVal.textContent = String(settings.warmthFilter);
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }

    if (fontInput && fontVal) {
      fontInput.value = String(settings.fontSize);
      fontVal.textContent = String(settings.fontSize);
      fontInput.addEventListener('input', (e) => {
        settings.fontSize = Number(e.target.value);
        fontVal.textContent = String(settings.fontSize);
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }

    if (blurInput && blurVal) {
      blurInput.value = String(settings.blurStrength);
      blurVal.textContent = String(settings.blurStrength);
      blurInput.addEventListener('input', (e) => {
        settings.blurStrength = Number(e.target.value);
        blurVal.textContent = String(settings.blurStrength);
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }

    if (dialogueCb) {
      dialogueCb.checked = Boolean(settings.dialogueHighlight);
      dialogueCb.addEventListener('change', (e) => {
        settings.dialogueHighlight = e.target.checked;
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }

    if (bgCb) {
      bgCb.checked = Boolean(settings.applyBundledBackground);
      bgCb.addEventListener('change', (e) => {
        settings.applyBundledBackground = e.target.checked;
        applyAstoriaTheme();
        saveSettingsDebounced();
      });
    }
  } catch (err) {
    console.warn('[AstoriaTheme] Impossible de charger settings.html', err);
  }
}

jQuery(async () => {
  applyAstoriaTheme();
  await initSettingsUI();

  const ctx = getContext?.();
  if (ctx?.registerSlashCommand) {
    ctx.registerSlashCommand(
      'astoria',
      (_args, value) => {
        const clean = String(value || '').trim().toLowerCase();
        const settings = getSettings();
        if (['nebula', 'amber', 'crimson', 'emerald'].includes(clean)) {
          settings.theme = clean;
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
  }
});
`;
}

function buildThemeCssVars(theme: ThemePalette): string {
  return `  --astoria-base: ${theme.bgBase};
  --astoria-surface: ${theme.bgSurface};
  --astoria-surface-elevated: ${theme.bgSurfaceElevated};
  --astoria-user-bubble: ${theme.bgUserBubble};
  --astoria-bot-bubble: ${theme.bgBotBubble};
  --astoria-text: ${theme.textPrimary};
  --astoria-text-muted: ${theme.textSecondary};
  --astoria-narration: ${theme.textNarration};
  --astoria-dialogue: ${theme.textDialogue};
  --astoria-accent: ${theme.accent};
  --astoria-accent-soft: ${theme.accentSoft};
  --astoria-user-accent: ${theme.userAccent};
  --astoria-bot-accent: ${theme.botAccent};
  --astoria-border: ${theme.borderSubtle};

  /* Variables natives SillyTavern */
  --SmartThemeBodyColor: var(--astoria-text);
  --SmartThemeEmColor: var(--astoria-narration);
  --SmartThemeQuoteColor: var(--astoria-dialogue);
  --SmartThemeBlurTintColor: var(--astoria-surface);
  --SmartThemeChatTintColor: var(--astoria-base);
  --SmartThemeBorderColor: var(--astoria-border);
  --SmartThemeShadowColor: rgba(0, 0, 0, 0.42);
  --SmartThemeUnderlineColor: var(--astoria-accent);`;
}

export function generateStyleCss(input: ExtensionBundleInput): string {
  const t = input.customThemes;
  const active = t[input.activeTheme] || THEME_PRESETS.nebula;

  return `/* ==========================================================================
   ${input.meta.extensionName || 'Astoria Eye-Comfort Theme'} — SillyTavern Full UI Theme
   Inspiré de MoonlitEchoesTheme · Optimisé yeux sensibles, Anime & Sci-Fi RP
   ========================================================================== */

:root {
  --astoria-bg-dim: ${input.comfort.bgDimOpacity.toFixed(2)};
  --astoria-bubble-alpha: ${Math.round(input.comfort.bubbleOpacity * 100)}%;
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
   1. FOND D'ÉCRAN SILLYTAVERN TOUJOURS VISIBLE & CONFORT VISUEL
   -------------------------------------------------------------------------- */
html {
  background-color: var(--astoria-base) !important;
  color: var(--astoria-text) !important;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

/* Garde body transparent pour ne jamais masquer #bg1 / #bg_custom de SillyTavern */
body {
  background-color: transparent !important;
  color: var(--astoria-text) !important;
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
   2. BARRE SUPÉRIEURE (#top-bar / #top-settings-holder) & TIROIRS (.drawer)
   -------------------------------------------------------------------------- */
#top-bar {
  background: var(--astoria-surface-elevated) !important;
  backdrop-filter: blur(var(--astoria-blur)) !important;
  -webkit-backdrop-filter: blur(var(--astoria-blur)) !important;
  border-bottom: 1px solid var(--astoria-border) !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
}

#top-settings-holder .drawer-icon {
  color: var(--astoria-text-muted) !important;
  transition: color 160ms ease, transform 160ms ease, background-color 160ms ease;
  border-radius: 8px;
}

#top-settings-holder .drawer-icon:hover,
#top-settings-holder .drawer-icon.openIcon {
  color: var(--astoria-accent) !important;
  background-color: var(--astoria-accent-soft) !important;
}

.drawer-content,
#left-nav-panel,
#right-nav-panel,
#character_popup,
#shadow_popup {
  background: var(--astoria-surface-elevated) !important;
  backdrop-filter: blur(calc(var(--astoria-blur) + 4px)) !important;
  -webkit-backdrop-filter: blur(calc(var(--astoria-blur) + 4px)) !important;
  border: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.45) !important;
}

.drawer-header,
.standoutHeader,
.inline-drawer-header {
  border-bottom: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
}

/* --------------------------------------------------------------------------
   3. ZONE DE CHAT (#sheld & #chat) & MESSAGES (.mes)
   -------------------------------------------------------------------------- */
#sheld {
  max-width: 1080px;
  margin: 0 auto;
  background: transparent !important;
}

#chat {
  background: transparent !important;
  border: none !important;
  padding: 16px 14px 28px !important;
  scrollbar-width: thin;
  scrollbar-color: var(--astoria-border) transparent;
}

#chat .mes {
  position: relative;
  margin: 0 0 14px 0 !important;
  padding: 16px 18px !important;
  border-radius: 14px !important;
  border: 1px solid var(--astoria-border) !important;
  background: color-mix(in srgb, var(--astoria-base) var(--astoria-bubble-alpha), transparent) !important;
  backdrop-filter: blur(var(--astoria-blur));
  -webkit-backdrop-filter: blur(var(--astoria-blur));
  transition: border-color 180ms ease, background-color 180ms ease;
}

#chat .mes[is_user="true"] {
  background: color-mix(in srgb, var(--astoria-user-accent) 14%, color-mix(in srgb, var(--astoria-base) var(--astoria-bubble-alpha), transparent)) !important;
  border-color: color-mix(in srgb, var(--astoria-user-accent) 32%, transparent) !important;
}

#chat .mes[is_user="false"]:not([is_system="true"]) {
  background: color-mix(in srgb, var(--astoria-base) var(--astoria-bubble-alpha), transparent) !important;
  border-color: color-mix(in srgb, var(--astoria-bot-accent) 24%, transparent) !important;
}

#chat .mes[is_system="true"] {
  background: rgba(15, 17, 24, 0.72) !important;
  border-style: dashed !important;
  color: var(--astoria-text-muted) !important;
}

/* --- Avatars (Bot & Persona Masculin) --- */
#chat .mes .avatar img,
.avatar img {
  ${
    input.comfort.showAvatarsRounded
      ? 'border-radius: 12px !important;'
      : 'border-radius: 50% !important;'
  }
  border: 1.5px solid var(--astoria-border) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  object-fit: cover;
}

#chat .mes[is_user="true"] .avatar img {
  border-color: color-mix(in srgb, var(--astoria-user-accent) 55%, transparent) !important;
}

#chat .mes[is_user="false"] .avatar img {
  border-color: color-mix(in srgb, var(--astoria-bot-accent) 55%, transparent) !important;
}

/* --- Noms & Métadonnées --- */
#chat .mes .ch_name {
  margin-bottom: 6px;
}

#chat .mes .name_text {
  font-weight: 600 !important;
  letter-spacing: 0.015em;
  color: var(--astoria-bot-accent) !important;
}

#chat .mes[is_user="true"] .name_text {
  color: var(--astoria-user-accent) !important;
}

#chat .mes .timestamp {
  color: var(--astoria-text-muted) !important;
  font-size: 0.78em !important;
  opacity: 0.78;
}

/* --- Boutons d'actions et Swipes --- */
#chat .mes .mes_buttons {
  opacity: 0.55;
  transition: opacity 150ms ease;
}

#chat .mes:hover .mes_buttons {
  opacity: 1;
}

#chat .mes .mes_button,
.swipe_left,
.swipe_right {
  color: var(--astoria-text-muted) !important;
  border-radius: 6px;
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

/* --- Typographie RP & Confort de Lecture --- */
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
  background: rgba(8, 10, 14, 0.78) !important;
  border: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
  border-radius: 8px;
}

/* --------------------------------------------------------------------------
   4. VARIANTES DE MISE EN PAGE DES MESSAGES (STYLE MOONLIT ECHOES)
   -------------------------------------------------------------------------- */

/* Style Murmure : bulles asymétriques droite/gauche pour bien séparer Bot & Persona */
:root[data-astoria-layout="whisper"] #chat .mes {
  max-width: 84% !important;
}

:root[data-astoria-layout="whisper"] #chat .mes[is_user="true"] {
  margin-left: auto !important;
  flex-direction: row-reverse;
  border-bottom-right-radius: 4px !important;
}

:root[data-astoria-layout="whisper"] #chat .mes[is_user="true"] .mes_block {
  text-align: left;
}

:root[data-astoria-layout="whisper"] #chat .mes[is_user="false"] {
  margin-right: auto !important;
  border-bottom-left-radius: 4px !important;
}

/* Style Chronique : roman centré très reposant pour les longs RP */
:root[data-astoria-layout="chronicle"] #chat .mes {
  max-width: 780px !important;
  margin-left: auto !important;
  margin-right: auto !important;
  padding: 20px 26px !important;
  border-radius: 10px !important;
}

/* Style Flux : épuré avec séparateurs discrets */
:root[data-astoria-layout="flux"] #chat .mes {
  background: rgba(12, 14, 20, 0.42) !important;
  border: none !important;
  border-bottom: 1px solid var(--astoria-border) !important;
  border-radius: 0 !important;
  margin-bottom: 2px !important;
}

/* --------------------------------------------------------------------------
   5. COMPOSER & ZONE DE SAISIE (#send_form)
   -------------------------------------------------------------------------- */
#send_form {
  background: var(--astoria-surface-elevated) !important;
  backdrop-filter: blur(var(--astoria-blur)) !important;
  -webkit-backdrop-filter: blur(var(--astoria-blur)) !important;
  border: 1px solid var(--astoria-border) !important;
  border-radius: 14px !important;
  padding: 6px 10px !important;
  margin-bottom: 10px !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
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
  opacity: 0.7;
}

#send_but,
#options_button,
#extensionsMenuButton {
  color: var(--astoria-text-muted) !important;
  border-radius: 8px !important;
  transition: color 150ms ease, background-color 150ms ease;
}

#send_but:hover,
#options_button:hover,
#extensionsMenuButton:hover {
  color: var(--astoria-accent) !important;
  background: var(--astoria-accent-soft) !important;
}

/* --------------------------------------------------------------------------
   6. LISTE DE PERSONNAGES, LOREBOOK, MODALES & FORMULAIRES
   -------------------------------------------------------------------------- */
.character_select,
.bogus_folder_select,
.world_entry,
.list-group-item {
  background: var(--astoria-surface) !important;
  border: 1px solid var(--astoria-border) !important;
  border-radius: 10px !important;
  color: var(--astoria-text) !important;
  transition: border-color 150ms ease, background-color 150ms ease;
}

.character_select:hover,
.world_entry:hover {
  background: var(--astoria-surface-elevated) !important;
  border-color: var(--astoria-accent) !important;
}

.character_select.is_fav .ch_name {
  color: var(--astoria-user-accent) !important;
}

.tag {
  background: var(--astoria-accent-soft) !important;
  border: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
  border-radius: 6px !important;
}

.popup,
.dialogue_popup,
dialog.popup {
  background: var(--astoria-surface-elevated) !important;
  border: 1px solid var(--astoria-border) !important;
  border-radius: 16px !important;
  color: var(--astoria-text) !important;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55) !important;
}

.menu_button {
  background: var(--astoria-surface) !important;
  border: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
  border-radius: 8px !important;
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
  background: rgba(10, 12, 18, 0.65) !important;
  border: 1px solid var(--astoria-border) !important;
  color: var(--astoria-text) !important;
  border-radius: 8px !important;
}

input.text_pole:focus,
textarea.text_pole:focus,
select.text_pole:focus {
  border-color: var(--astoria-accent) !important;
  outline: none !important;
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
  margin-top: 8px;
}

/* Scrollbars discrètes */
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
    padding: 12px 14px !important;
    max-width: 100% !important;
  }
}
`;
}

export function generateThemePresetJson(theme: ThemePalette): string {
  return JSON.stringify(
    {
      name: `Astoria — ${theme.name}`,
      main_text_color: theme.textPrimary,
      italics_text_color: theme.textNarration,
      quote_text_color: theme.textDialogue,
      blur_tint_color: theme.bgSurface,
      chat_tint_color: theme.bgBase,
      user_mes_blur_tint_color: theme.bgUserBubble,
      bot_mes_blur_tint_color: theme.bgBotBubble,
      shadow_color: 'rgba(0, 0, 0, 0.45)',
      border_color: theme.borderSubtle,
      underline_color: theme.accent,
      blur_strength: 12,
      shadow_width: 2,
      font_scale: 1,
      chat_display: 0,
      no_shadows: false,
      chat_width: 55,
      avatar_style: 1,
    },
    null,
    2
  );
}

export function generateReadmeMd(meta: ExtensionMeta): string {
  return `# ${meta.extensionName}

Extension de thème complète pour **SillyTavern**, inspirée de *MoonlitEchoesTheme* et optimisée pour les yeux sensibles, le RP anime, la science-fiction et les sessions immersives longues.

## Contenu du pack

- **4 thèmes doux intégrés** : *Nébuleuse Nocturne*, *Station Orbitale Ambre* (zéro lumière bleue), *Sanctuaire Écarlate*, et *Brume d'Émeraude*.
- **4 styles de bulles RP** : *Écho*, *Murmure* (bulles droite/gauche bot vs persona), *Chronique* (roman centré), *Flux*.
- **Contrôles de confort visuel en direct** dans SillyTavern (*Extensions → Astoria Theme & Confort Visuel*) : assombrissement du fond, filtre anti-lumière bleue, taille du texte, flou des panneaux.
- **Fonds d'écran & Avatars inclus** dans \`assets/\` + presets natifs dans \`themes/\`.

## Installation dans SillyTavern

### Méthode 1 : Locale (ZIP)
1. Décompresse le dossier dans \`SillyTavern/public/scripts/extensions/third-party/SillyTavern-AstoriaTheme/\`.
2. Vérifie que \`manifest.json\`, \`index.js\` et \`style.css\` sont bien à la racine de ce dossier.
3. Redémarre ou rafraîchis SillyTavern.
4. Ouvre l'onglet **Extensions** (icône puzzle) pour ajuster ton thème et ton confort visuel à tout moment.

### Méthode 2 : GitHub (comme MoonlitEchoesTheme)
1. Envoie le contenu de ce dossier sur un dépôt GitHub public.
2. Dans SillyTavern → **Extensions → Install Extension**, colle l'URL du dépôt GitHub.

### Bonus : Importer les avatars
Les portraits générés pour **${meta.botName}** et **${meta.personaName}** se trouvent dans \`assets/avatars/\`. Tu peux les glisser directement sur tes fiches Personnage et Persona dans SillyTavern.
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
    if (botBytes) avatarDir.file('bot-avatar.png', botBytes);

    const userBytes = await fetchAsUint8Array(input.userAvatarUrl);
    if (userBytes) avatarDir.file('user-persona-avatar.png', userBytes);
  }

  return zip.generateAsync({ type: 'blob' });
}
