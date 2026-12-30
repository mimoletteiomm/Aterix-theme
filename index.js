// @ts-nocheck
import { extension_settings, getContext } from '../../../extensions.js';
import { saveSettingsDebounced } from '../../../../script.js';

const EXTENSION_NAME = 'AstoriaTheme';
const EXTENSION_FOLDER = new URL('.', import.meta.url).pathname;

const DEFAULT_SETTINGS = {
  enabled: true,
  theme: "nebula",
  layout: "whisper",
  bgDimOpacity: 22,
  bubbleAlpha: 76,
  warmthFilter: 6,
  fontSize: 15.5,
  lineHeight: 1.7,
  blurStrength: 10,
  dialogueHighlight: true,
  applyBundledBackground: false,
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
  root.style.setProperty('--astoria-bubble-alpha', `${bubblePercent}%`);
  root.style.setProperty('--astoria-warmth', `${settings.warmthFilter}%`);
  root.style.setProperty('--astoria-font-size', `${settings.fontSize}px`);
  root.style.setProperty('--astoria-line-height', String(settings.lineHeight));
  root.style.setProperty('--astoria-blur', `${settings.blurStrength}px`);
  root.style.setProperty('--SmartThemeFontSize', `${settings.fontSize}px`);
  root.style.setProperty('--SmartThemeBlurStrength', `${settings.blurStrength}px`);

  if (settings.applyBundledBackground) {
    const relPath = THEME_BACKGROUNDS[settings.theme] || THEME_BACKGROUNDS.nebula;
    const bgUrl = `${EXTENSION_FOLDER}${relPath}`;
    root.style.setProperty('--astoria-bg-image', `url("${bgUrl}")`);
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
    const response = await fetch(`${EXTENSION_FOLDER}settings.html`);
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
          return `Thème Astoria appliqué : ${clean}`;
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
