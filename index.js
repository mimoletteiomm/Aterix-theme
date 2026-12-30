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
      "blur_tint_color": "rgba(12, 15, 24, 0.72)",
      "chat_tint_color": "rgba(12, 15, 24, 0)",
      "user_mes_blur_tint_color": "rgba(22, 31, 50, 0.46)",
      "bot_mes_blur_tint_color": "rgba(12, 15, 24, 0.46)",
      "shadow_color": "rgba(0, 0, 0, 0.35)",
      "border_color": "rgba(162, 178, 214, 0.18)",
      "underline_color": "#6E9BC4",
      "blur_strength": 8,
      "shadow_width": 1,
      "font_scale": 1,
      "chat_display": 0,
      "no_shadows": false,
      "chat_width": 64,
      "avatar_style": 1,
      "waifuMode": false,
      "custom_css": "#preloader { background: rgba(12, 15, 24, 0.96) !important; }\n#preloader .load-spinner, .load-spinner { background: transparent !important; border: none !important; box-shadow: none !important; color: #DDE2EE !important; }\n#preloader .fa-gear, #preloader .fa-cog, .load-spinner i { color: #6E9BC4 !important; }"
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
      "blur_tint_color": "rgba(18, 15, 14, 0.72)",
      "chat_tint_color": "rgba(18, 15, 14, 0)",
      "user_mes_blur_tint_color": "rgba(34, 27, 22, 0.46)",
      "bot_mes_blur_tint_color": "rgba(18, 15, 14, 0.46)",
      "shadow_color": "rgba(0, 0, 0, 0.35)",
      "border_color": "rgba(220, 195, 170, 0.16)",
      "underline_color": "#C78E65",
      "blur_strength": 8,
      "shadow_width": 1,
      "font_scale": 1,
      "chat_display": 0,
      "no_shadows": false,
      "chat_width": 64,
      "avatar_style": 1,
      "waifuMode": false,
      "custom_css": "#preloader { background: rgba(18, 15, 14, 0.96) !important; }\n#preloader .load-spinner, .load-spinner { background: transparent !important; border: none !important; box-shadow: none !important; color: #E3DCD1 !important; }\n#preloader .fa-gear, #preloader .fa-cog, .load-spinner i { color: #C78E65 !important; }"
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
      "blur_tint_color": "rgba(20, 14, 23, 0.72)",
      "chat_tint_color": "rgba(20, 14, 23, 0)",
      "user_mes_blur_tint_color": "rgba(36, 23, 35, 0.46)",
      "bot_mes_blur_tint_color": "rgba(20, 14, 23, 0.46)",
      "shadow_color": "rgba(0, 0, 0, 0.35)",
      "border_color": "rgba(218, 176, 194, 0.17)",
      "underline_color": "#C27E93",
      "blur_strength": 8,
      "shadow_width": 1,
      "font_scale": 1,
      "chat_display": 0,
      "no_shadows": false,
      "chat_width": 64,
      "avatar_style": 1,
      "waifuMode": false,
      "custom_css": "#preloader { background: rgba(20, 14, 23, 0.96) !important; }\n#preloader .load-spinner, .load-spinner { background: transparent !important; border: none !important; box-shadow: none !important; color: #E4DCE3 !important; }\n#preloader .fa-gear, #preloader .fa-cog, .load-spinner i { color: #C27E93 !important; }"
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
      "blur_tint_color": "rgba(13, 20, 19, 0.72)",
      "chat_tint_color": "rgba(13, 20, 19, 0)",
      "user_mes_blur_tint_color": "rgba(21, 35, 32, 0.46)",
      "bot_mes_blur_tint_color": "rgba(13, 20, 19, 0.46)",
      "shadow_color": "rgba(0, 0, 0, 0.35)",
      "border_color": "rgba(175, 210, 198, 0.16)",
      "underline_color": "#6BA696",
      "blur_strength": 8,
      "shadow_width": 1,
      "font_scale": 1,
      "chat_display": 0,
      "no_shadows": false,
      "chat_width": 64,
      "avatar_style": 1,
      "waifuMode": false,
      "custom_css": "#preloader { background: rgba(13, 20, 19, 0.96) !important; }\n#preloader .load-spinner, .load-spinner { background: transparent !important; border: none !important; box-shadow: none !important; color: #D9E3E0 !important; }\n#preloader .fa-gear, #preloader .fa-cog, .load-spinner i { color: #6BA696 !important; }"
    }
  }
];

const DEFAULT_SETTINGS = {
  enabled: true,
  theme: "nebula",
  layout: "hud",
  bgDimOpacity: 14,
  bubbleAlpha: 46,
  warmthFilter: 6,
  fontSize: 15.5,
  lineHeight: 1.7,
  blurStrength: 8,
  dialogueHighlight: true,
  applyBundledBackground: false,
  showOrbitalHud: true,
  showCornerOrnaments: true,
  uiThemesSynced: false,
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
  const alpha = Math.min(0.9, Math.max(0.1, (settings.bubbleAlpha ?? 46) / 100));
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

  root.setAttribute('data-astoria-theme', settings.theme);
  root.setAttribute('data-astoria-layout', settings.layout);
  root.setAttribute('data-astoria-dialogue', settings.dialogueHighlight ? 'enhanced' : 'standard');
  root.setAttribute('data-astoria-ornaments', settings.showCornerOrnaments ? 'on' : 'off');

  const dimDecimal = Math.min(0.85, Math.max(0, (settings.bgDimOpacity ?? 14) / 100));
  const bubbleDecimal = Math.min(0.9, Math.max(0.1, (settings.bubbleAlpha ?? 46) / 100));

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

  updateOrbitalHud();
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

    const settings = getSettings();
    settings.uiThemesSynced = true;
    saveSettingsDebounced();

    if (statusEl) {
      statusEl.textContent =
        savedCount > 0
          ? `${savedCount} UI Themes Astoria ajoutés dans Paramètres → UI Theme !`
          : 'Les 4 UI Themes Astoria sont déjà présents dans SillyTavern.';
    }
  } catch (err) {
    if (statusEl && forceNotify) {
      statusEl.textContent = 'Impossible de joindre /api/themes/save (réessaie après rechargement).';
    }
  }
}

function updateOrbitalHud() {
  const settings = getSettings();
  const hud = document.getElementById('astoria-orbital-hud');
  if (!hud) return;

  hud.style.display = settings.showOrbitalHud ? 'flex' : 'none';
  if (!settings.showOrbitalHud) return;

  const ctx = getContext?.();
  const botEl = document.getElementById('astoria-hud-bot');
  const userEl = document.getElementById('astoria-hud-user');
  if (botEl) botEl.textContent = ctx?.name2 || 'Personnage';
  if (userEl) userEl.textContent = ctx?.name1 || 'Persona';

  hud.querySelectorAll('[data-astoria-pick-theme]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-astoria-pick-theme') === settings.theme);
  });

  const layoutSelect = document.getElementById('astoria-hud-layout');
  if (layoutSelect) layoutSelect.value = settings.layout;

  const alphaSlider = document.getElementById('astoria-hud-alpha');
  const alphaLabel = document.getElementById('astoria-hud-alpha-val');
  if (alphaSlider) alphaSlider.value = String(settings.bubbleAlpha);
  if (alphaLabel) alphaLabel.textContent = `${settings.bubbleAlpha}%`;
}

function mountOrbitalHud() {
  if (document.getElementById('astoria-orbital-hud')) {
    updateOrbitalHud();
    return;
  }

  const sheld = document.getElementById('sheld');
  const chat = document.getElementById('chat');
  if (!sheld || !chat) return;

  const hud = document.createElement('div');
  hud.id = 'astoria-orbital-hud';
  hud.innerHTML = `
    <div class="astoria-hud-identity">
      <span class="astoria-hud-pair">
        <span id="astoria-hud-bot" class="astoria-hud-bot">Bot</span>
        <span class="astoria-hud-sep">&times;</span>
        <span id="astoria-hud-user" class="astoria-hud-user">Persona</span>
      </span>
    </div>
    <div class="astoria-hud-controls">
      <div class="astoria-hud-swatches" role="group" aria-label="Ambiances">
        <button type="button" data-astoria-pick-theme="nebula" title="Nébuleuse Nocturne"></button>
        <button type="button" data-astoria-pick-theme="amber" title="Station Orbitale Ambre"></button>
        <button type="button" data-astoria-pick-theme="crimson" title="Sanctuaire Écarlate"></button>
        <button type="button" data-astoria-pick-theme="emerald" title="Brume d'Émeraude"></button>
      </div>
      <select id="astoria-hud-layout" title="Style des messages">
        <option value="hud">Cyber-HUD</option>
        <option value="whisper">Murmure</option>
        <option value="echo">Écho</option>
        <option value="chronicle">Chronique</option>
        <option value="flux">Flux</option>
      </select>
      <label class="astoria-hud-alpha-wrap" title="Opacité des box de chat">
        <span>Box</span>
        <input id="astoria-hud-alpha" type="range" min="10" max="90" step="1" />
        <span id="astoria-hud-alpha-val">46%</span>
      </label>
    </div>
  `;

  sheld.insertBefore(hud, chat);

  hud.querySelectorAll('[data-astoria-pick-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const settings = getSettings();
      settings.theme = btn.getAttribute('data-astoria-pick-theme') || 'nebula';
      const panelSelect = document.getElementById('astoria-theme-select');
      if (panelSelect) panelSelect.value = settings.theme;
      applyAstoriaTheme();
      saveSettingsDebounced();
    });
  });

  const hudLayout = document.getElementById('astoria-hud-layout');
  if (hudLayout) {
    hudLayout.addEventListener('change', (e) => {
      const settings = getSettings();
      settings.layout = e.target.value;
      const panelLayout = document.getElementById('astoria-layout-select');
      if (panelLayout) panelLayout.value = settings.layout;
      applyAstoriaTheme();
      saveSettingsDebounced();
    });
  }

  const hudAlpha = document.getElementById('astoria-hud-alpha');
  if (hudAlpha) {
    hudAlpha.addEventListener('input', (e) => {
      const settings = getSettings();
      settings.bubbleAlpha = Number(e.target.value);
      const panelAlpha = document.getElementById('astoria-bubble-alpha');
      const panelAlphaVal = document.getElementById('astoria-bubble-alpha-val');
      if (panelAlpha) panelAlpha.value = String(settings.bubbleAlpha);
      if (panelAlphaVal) panelAlphaVal.textContent = String(settings.bubbleAlpha);
      applyAstoriaTheme();
      saveSettingsDebounced();
    });
  }

  updateOrbitalHud();
}

function enhanceMessageTypography(rootEl) {
  if (!rootEl) return;
  const blocks = rootEl.querySelectorAll ? rootEl.querySelectorAll('.mes_text p') : [];
  blocks.forEach((p) => {
    if (p.dataset.astoriaFormatted === '1') return;
    p.dataset.astoriaFormatted = '1';
    p.childNodes.forEach((node) => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const text = node.textContent || '';
      if (!/\[[^\]]{2,160}\]/.test(text)) return;
      const frag = document.createDocumentFragment();
      const parts = text.split(/(\[[^\]]{2,160}\])/g);
      parts.forEach((part) => {
        if (/^\[[^\]]{2,160}\]$/.test(part)) {
          const span = document.createElement('span');
          span.className = 'astoria-comm';
          span.textContent = part;
          frag.appendChild(span);
        } else {
          frag.appendChild(document.createTextNode(part));
        }
      });
      node.replaceWith(frag);
    });
  });
}

function watchChatUpdates() {
  const chat = document.getElementById('chat');
  if (!chat) return;
  enhanceMessageTypography(chat);
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach((n) => {
        if (n.nodeType === Node.ELEMENT_NODE) enhanceMessageTypography(n);
      });
    }
    updateOrbitalHud();
  });
  observer.observe(chat, { childList: true, subtree: false });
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

    const bindRange = (id, valId, key, suffix = '') => {
      const input = document.getElementById(id);
      const val = document.getElementById(valId);
      if (!input || !val) return;
      input.value = String(settings[key]);
      val.textContent = String(settings[key]) + suffix;
      input.addEventListener('input', (e) => {
        settings[key] = Number(e.target.value);
        val.textContent = String(settings[key]) + suffix;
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
    bindCheck('astoria-orbital-hud', 'showOrbitalHud');
    bindCheck('astoria-corner-ornaments', 'showCornerOrnaments');

    const syncBtn = document.getElementById('astoria-sync-uithemes');
    if (syncBtn) {
      syncBtn.addEventListener('click', () => installUiThemesToSillyTavern(true));
    }
  } catch (err) {
    console.warn('[AstoriaTheme] Erreur de chargement settings.html', err);
  }
}

jQuery(async () => {
  applyAstoriaTheme();
  mountOrbitalHud();
  watchChatUpdates();
  await initSettingsUI();
  await installUiThemesToSillyTavern(false);

  const ctx = getContext?.();
  if (ctx?.eventSource && ctx?.event_types) {
    const events = [
      ctx.event_types.CHAT_CHANGED,
      ctx.event_types.CHARACTER_LOADED,
      ctx.event_types.CHARACTER_MESSAGE_RENDERED,
      ctx.event_types.USER_MESSAGE_RENDERED,
    ].filter(Boolean);
    events.forEach((ev) => {
      ctx.eventSource.on(ev, () => {
        mountOrbitalHud();
        enhanceMessageTypography(document.getElementById('chat'));
      });
    });
  }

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
