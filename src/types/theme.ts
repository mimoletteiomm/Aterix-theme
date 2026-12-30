export type ThemeId = 'nebula' | 'amber' | 'crimson' | 'emerald';

export type ChatLayoutId = 'hud' | 'echo' | 'whisper' | 'chronicle' | 'flux';

export type NovelAIModelId =
  | 'nai-diffusion-4-5-full'
  | 'nai-diffusion-4-5-curated'
  | 'nai-diffusion-4-full'
  | 'nai-diffusion-3';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  subtitle: string;
  universe: string;
  bgBase: string;
  bgRgb: string;
  userRgb: string;
  bgSurface: string;
  bgSurfaceElevated: string;
  bgUserBubble: string;
  bgBotBubble: string;
  textPrimary: string;
  textSecondary: string;
  textNarration: string;
  textDialogue: string;
  accent: string;
  accentSoft: string;
  userAccent: string;
  botAccent: string;
  borderSubtle: string;
  defaultBackground: string;
}

export interface ComfortSettings {
  bgDimOpacity: number;      // 0.00 to 0.85 (assombrissement du fond)
  bubbleOpacity: number;     // 0.10 to 0.90 (opacité des box de chat)
  blurStrength: number;      // 0 to 20 px
  fontSize: number;          // 14 to 19 px
  lineHeight: number;        // 1.5 to 1.9
  warmthFilter: number;      // 0 to 30 (%) filtre anti-lumière bleue
  highReadabilityDialogue: boolean;
  showAvatarsRounded: boolean;
  compactTopBar: boolean;
  preserveUserBackground: boolean;
  showOrbitalHud: boolean;
  showCornerOrnaments: boolean;
}

export interface ExtensionMeta {
  extensionName: string;
  author: string;
  version: string;
  homePage: string;
  botName: string;
  personaName: string;
}

export interface NovelAIPromptTemplate {
  id: string;
  title: string;
  category: 'background' | 'bot_avatar' | 'user_avatar';
  targetThemeId?: ThemeId;
  aspect: '16:9' | '1:1' | '2:3';
  width: number;
  height: number;
  prompt: string;
  negativePrompt: string;
  description: string;
}

export interface GeneratedAsset {
  id: string;
  name: string;
  category: 'background' | 'bot_avatar' | 'user_avatar';
  dataUrl: string;
  source: 'novelai' | 'upload' | 'studio';
  seed?: number;
  model?: string;
}
