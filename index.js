// @ts-nocheck
import { extension_settings, getContext } from '../../../extensions.js';
import { saveSettingsDebounced } from '../../../../script.js';

const EXTENSION_NAME = 'AstoriaTheme';
const EXTENSION_FOLDER = new URL('.', import.meta.url).pathname;

const ASTORIA_THEMES = [
  {
    "id": "nebula",
    "name": "Astoria — Nébuleuse Nocturne",
    "bgRgb": "12, 15, 24",
    "userRgb": "22, 31, 50",
    "textPrimary": "#DDE2EE",
    "textNarration": "#B7C0D6",
    "textDialogue": "#EDF1FA",
    "accent": "#6E9BC4",
    "borderSubtle": "rgba(162, 178, 214, 0.18)",
    "json": {
      "name": "Astoria — Nébuleuse Nocturne",
      "main_text_color": "#DDE2EE",
      "italics_text_color": "#B7C0D6",
      "quote_text_color": "#EDF1FA",
      "blur_tint_color": "rgba(12, 15, 24, 0.68)",
      "chat_tint_color": "rgba(0, 0, 0, 0)",
      "user_mes_blur_tint_color": "rgba(22, 31, 50, 0.42)",
      "bot_mes_blur_tint_color": "rgba(12, 15, 24, 0.42)",
      "shadow_color": "rgba(0, 0, 0, 0.35)",
      "border_color": "rgba(162, 178, 214, 0.18)",
      "underline_color": "#6E9BC4",
      "blur_strength": 8,
      "shadow_width": 1,
      "font_scale": 1,
      "chat_display": 0,
      "no_shadows": false,
      "chat_width": 66,
      "avatar_style": 1,
      "waifuMode": false,
      "custom_css": "#preloader { background: rgba(12, 15, 24, 0.96) !important; }\n#preloader .load-spinner, .load-spinner { background: transparent !important; border: none !important; box-shadow: none !important; color: #DDE2EE !important; }\n#preloader .fa-gear, #preloader .fa-cog, .load-spinner i { color: #6E9BC4 !important; }\n#sheld, #chat { background: transparent !important; }"
    }
  },
  {
    "id": "amber",
    "name": "Astoria — Station Orbitale Ambre",
    "bgRgb": "18, 15, 14",
    "userRgb": "34, 27, 22",
    "textPrimary": "#E3DCD1",
    "textNarration": "#C4B8A8",
    "textDialogue": "#F2EADE",
    "accent": "#C78E65",
    "borderSubtle": "rgba(220, 195, 170, 0.16)",
    "json": {
      "name": "Astoria — Station Orbitale Ambre",
      "main_text_color": "#E3DCD1",
      "italics_text_color": "#C4B8A8",
      "quote_text_color": "#F2EADE",
      "blur_tint_color": "rgba(18, 15, 14, 0.68)",
      "chat_tint_color": "rgba(0, 0, 0, 0)",
      "user_mes_blur_tint_color": "rgba(34, 27, 22, 0.42)",
      "bot_mes_blur_tint_color": "rgba(18, 15, 14, 0.42)",
      "shadow_color": "rgba(0, 0, 0, 0.35)",
      "border_color": "rgba(220, 195, 170, 0.16)",
      "underline_color": "#C78E65",
      "blur_strength": 8,
      "shadow_width": 1,
      "font_scale": 1,
      "chat_display": 0,
      "no_shadows": false,
      "chat_width": 66,
      "avatar_style": 1,
      "waifuMode": false,
      "custom_css": "#preloader { background: rgba(18, 15, 14, 0.96) !important; }\n#preloader .load-spinner, .load-spinner { background: transparent !important; border: none !important; box-shadow: none !important; color: #E3DCD1 !important; }\n#preloader .fa-gear, #preloader .fa-cog, .load-spinner i { color: #C78E65 !important; }\n#sheld, #chat { background: transparent !important; }"
    }
  },
  {
    "id": "crimson",
    "name": "Astoria — Sanctuaire Écarlate",
    "bgRgb": "20, 14, 23",
    "userRgb": "36, 23, 35",
    "textPrimary": "#E4DCE3",
    "textNarration": "#C6B8C6",
    "textDialogue": "#F2E8F1",
    "accent": "#C27E93",
    "borderSubtle": "rgba(218, 176, 194, 0.17)",
    "json": {
      "name": "Astoria — Sanctuaire Écarlate",
      "main_text_color": "#E4DCE3",
      "italics_text_color": "#C6B8C6",
      "quote_text_color": "#F2E8F1",
      "blur_tint_color": "rgba(20, 14, 23, 0.68)",
      "chat_tint_color": "rgba(0, 0, 0, 0)",
      "user_mes_blur_tint_color": "rgba(36, 23, 35, 0.42)",
      "bot_mes_blur_tint_color": "rgba(20, 14, 23, 0.42)",
      "shadow_color": "rgba(0, 0, 0, 0.35)",
      "border_color": "rgba(218, 176, 194, 0.17)",
      "underline_color": "#C27E93",
      "blur_strength": 8,
      "shadow_width": 1,
      "font_scale": 1,
      "chat_display": 0,
      "no_shadows": false,
      "chat_width": 66,
      "avatar_style": 1,
      "waifuMode": false,
      "custom_css": "#preloader { background: rgba(20, 14, 23, 0.96) !important; }\n#preloader .load-spinner, .load-spinner { background: transparent !important; border: none !important; box-shadow: none !important; color: #E4DCE3 !important; }\n#preloader .fa-gear, #preloader .fa-cog, .load-spinner i { color: #C27E93 !important; }\n#sheld, #chat { background: transparent !important; }"
    }
  },
  {
    "id": "emerald",
    "name": "Astoria — Brume d'Émeraude",
    "bgRgb": "13, 20, 19",
    "userRgb": "21, 35, 32",
    "textPrimary": "#D9E3E0",
    "textNarration": "#B4C7C1",
    "textDialogue": "#EAF3EE",
    "accent": "#6BA696",
    "borderSubtle": "rgba(175, 210, 198, 0.16)",
    "json": {
      "name": "Astoria — Brume d'Émeraude",
      "main_text_color": "#D9E3E0",
      "italics_text_color": "#B4C7C1",
      "quote_text_color": "#EAF3EE",
      "blur_tint_color": "rgba(13, 20, 19, 0.68)",
      "chat_tint_color": "rgba(0, 0, 0, 0)",
      "user_mes_blur_tint_color": "rgba(21, 35, 32, 0.42)",
      "bot_mes_blur_tint_color": "rgba(13, 20, 19, 0.42)",
      "shadow_color": "rgba(0, 0, 0, 0.35)",
      "border_color": "rgba(175, 210, 198, 0.16)",
      "underline_color": "#6BA696",
      "blur_strength": 8,
      "shadow_width": 1,
      "font_scale": 1,
      "chat_display": 0,
      "no_shadows": false,
      "chat_width": 66,
      "avatar_style": 1,
      "waifuMode": false,
      "custom_css": "#preloader { background: rgba(13, 20, 19, 0.96) !important; }\n#preloader .load-spinner, .load-spinner { background: transparent !important; border: none !important; box-shadow: none !important; color: #D9E3E0 !important; }\n#preloader .fa-gear, #preloader .fa-cog, .load-spinner i { color: #6BA696 !important; }\n#sheld, #chat { background: transparent !important; }"
    }
  }
];

const DEFAULT_SETTINGS = {
  enabled: true,
  theme: "nebula",
  layout: "echo",
  bgDimOpacity: 0,
  bubbleAlpha: 42,
  warmthFilter: 4,
  fontSize: 15.5,
  lineHeight: 1.7,
  blurStrength: 8,
  dialogueHighlight: true,
  applyBundledBackground: false,
  showCornerOrnaments: true,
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
  root.style.setProperty('--SmartThemeBlurTintColor', `rgba(${themeMeta.bgRgb}, ${panelAlpha.toFixed(2)})`);
  root.style.setProperty('--SmartThemeChatTintColor', 'rgba(0, 0, 0, 0)');
  root.style.setProperty('--SmartThemeBorderColor', themeMeta.borderSubtle);
  root.style.setProperty('--SmartThemeUnderlineColor', themeMeta.accent);
  root.style.setProperty('--SmartThemeFontSize', `${settings.fontSize}px`);
  root.style.setProperty('--SmartThemeBlurStrength', `${settings.blurStrength}px`);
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
  root.style.setProperty('--astoria-warmth', `${settings.warmthFilter}%`);
  root.style.setProperty('--astoria-font-size', `${settings.fontSize}px`);
  root.style.setProperty('--astoria-line-height', String(settings.lineHeight));
  root.style.setProperty('--astoria-blur', `${settings.blurStrength}px`);

  syncNativeSmartThemeVars(themeMeta, settings);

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
          ? `${savedCount} UI Themes Astoria ajoutés dans Paramètres → UI Theme !`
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
    const response = await fetch(`${EXTENSION_FOLDER}settings.html`);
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
  return `Style Astoria appliqué : ${layoutId}`;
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
          return `Thème Astoria appliqué : ${clean}`;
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
