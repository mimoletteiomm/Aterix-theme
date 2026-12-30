import {
  ChatLayoutId,
  ComfortSettings,
  NovelAIPromptTemplate,
  ThemeId,
  ThemePalette,
} from '../types/theme';

export const THEME_PRESETS: Record<ThemeId, ThemePalette> = {
  nebula: {
    id: 'nebula',
    name: 'Nébuleuse Nocturne',
    subtitle: 'Observatoire orbital · Indigo doux',
    universe: 'Space Opera & Anime',
    bgBase: '#0C0F17',
    bgRgb: '12, 15, 24',
    userRgb: '22, 31, 50',
    bgSurface: 'rgba(15, 20, 32, 0.72)',
    bgSurfaceElevated: 'rgba(18, 24, 38, 0.82)',
    bgUserBubble: 'rgba(22, 31, 50, 0.46)',
    bgBotBubble: 'rgba(12, 15, 24, 0.46)',
    textPrimary: '#DDE2EE',
    textSecondary: '#98A2BA',
    textNarration: '#B7C0D6',
    textDialogue: '#EDF1FA',
    accent: '#6E9BC4',
    accentSoft: 'rgba(110, 155, 196, 0.18)',
    userAccent: '#7CA8C8',
    botAccent: '#A193C9',
    borderSubtle: 'rgba(162, 178, 214, 0.18)',
    defaultBackground: '/src/assets/images/bg_nebuleuse_scifi_1798655139997.jpg',
  },
  amber: {
    id: 'amber',
    name: 'Station Orbitale Ambre',
    subtitle: 'Cyber-noir pluvieux · Zéro lumière bleue',
    universe: 'Cyberpunk Doux & Lo-Fi',
    bgBase: '#110F0E',
    bgRgb: '18, 15, 14',
    userRgb: '34, 27, 22',
    bgSurface: 'rgba(22, 19, 17, 0.74)',
    bgSurfaceElevated: 'rgba(28, 23, 20, 0.84)',
    bgUserBubble: 'rgba(34, 27, 22, 0.46)',
    bgBotBubble: 'rgba(18, 15, 14, 0.46)',
    textPrimary: '#E3DCD1',
    textSecondary: '#A89C8E',
    textNarration: '#C4B8A8',
    textDialogue: '#F2EADE',
    accent: '#C78E65',
    accentSoft: 'rgba(199, 142, 101, 0.18)',
    userAccent: '#D1A07A',
    botAccent: '#A6B09D',
    borderSubtle: 'rgba(220, 195, 170, 0.16)',
    defaultBackground: '/src/assets/images/bg_station_ambre_1798655140176.jpg',
  },
  crimson: {
    id: 'crimson',
    name: 'Sanctuaire Écarlate',
    subtitle: 'Velours prune & rose cendré · Nocturne',
    universe: 'Dark Romance BL & Gothique SF',
    bgBase: '#120E14',
    bgRgb: '20, 14, 23',
    userRgb: '36, 23, 35',
    bgSurface: 'rgba(24, 18, 27, 0.74)',
    bgSurfaceElevated: 'rgba(30, 22, 34, 0.84)',
    bgUserBubble: 'rgba(36, 23, 35, 0.46)',
    bgBotBubble: 'rgba(20, 14, 23, 0.46)',
    textPrimary: '#E4DCE3',
    textSecondary: '#A896A6',
    textNarration: '#C6B8C6',
    textDialogue: '#F2E8F1',
    accent: '#C27E93',
    accentSoft: 'rgba(194, 126, 147, 0.18)',
    userAccent: '#C98A9D',
    botAccent: '#A598C4',
    borderSubtle: 'rgba(218, 176, 194, 0.17)',
    defaultBackground: '/src/assets/images/bg_sanctuaire_ecarlate_1798655140663.jpg',
  },
  emerald: {
    id: 'emerald',
    name: "Brume d'Émeraude",
    subtitle: 'Serre spatiale · Sauge & ardoise calme',
    universe: 'Solarpunk & Mecha Calme',
    bgBase: '#0C1211',
    bgRgb: '13, 20, 19',
    userRgb: '21, 35, 32',
    bgSurface: 'rgba(16, 24, 22, 0.74)',
    bgSurfaceElevated: 'rgba(20, 31, 28, 0.84)',
    bgUserBubble: 'rgba(21, 35, 32, 0.46)',
    bgBotBubble: 'rgba(13, 20, 19, 0.46)',
    textPrimary: '#D9E3E0',
    textSecondary: '#92A8A2',
    textNarration: '#B4C7C1',
    textDialogue: '#EAF3EE',
    accent: '#6BA696',
    accentSoft: 'rgba(107, 166, 150, 0.18)',
    userAccent: '#7DB5A6',
    botAccent: '#90A7BD',
    borderSubtle: 'rgba(175, 210, 198, 0.16)',
    defaultBackground: '/src/assets/images/bg_brume_emeraude_1798655140049.jpg',
  },
};

export const CHAT_LAYOUTS: Array<{
  id: ChatLayoutId;
  name: string;
  description: string;
}> = [
  {
    id: 'hud',
    name: 'Cyber-HUD (Sci-Fi)',
    description: 'Cartes glassmorphiques avec coins biseautés, encoches d’angle et badges de rôle.',
  },
  {
    id: 'whisper',
    name: 'Murmure (Bulles RP)',
    description: 'Bulles asymétriques droite/gauche très transparentes pour séparer ton perso du bot.',
  },
  {
    id: 'echo',
    name: 'Écho (Cartes Douces)',
    description: 'Messages en cartes pleines largeur avec séparation nette et aérée.',
  },
  {
    id: 'chronicle',
    name: 'Chronique (Roman)',
    description: 'Mise en page centrée style light-novel, idéale pour les longs paragraphes.',
  },
  {
    id: 'flux',
    name: 'Flux (Minimaliste)',
    description: 'Épuré sans cadres lourds, séparateurs fins et transparence maximale.',
  },
];

export const DEFAULT_COMFORT: ComfortSettings = {
  bgDimOpacity: 0.14,
  bubbleOpacity: 0.46,
  blurStrength: 8,
  fontSize: 15.5,
  lineHeight: 1.7,
  warmthFilter: 6,
  highReadabilityDialogue: true,
  showAvatarsRounded: true,
  compactTopBar: false,
  preserveUserBackground: true,
  showOrbitalHud: true,
  showCornerOrnaments: true,
};

export const DEFAULT_AVATARS = {
  bot: '/src/assets/images/avatar_bot_kael_1798655140250.jpg',
  user: '/src/assets/images/avatar_user_ren_1798655142514.jpg',
};

export const NOVELAI_PROMPTS: NovelAIPromptTemplate[] = [
  {
    id: 'nai-bg-nebula',
    title: 'Observatoire Nébuleuse (Fond)',
    category: 'background',
    targetThemeId: 'nebula',
    aspect: '16:9',
    width: 1216,
    height: 832,
    description: 'Salle d’observation spatiale sombre et apaisante, sans éblouissement.',
    prompt:
      'scenery, no humans, dark atmospheric anime background, quiet futuristic orbital observatory interior at night, floor to ceiling glass window overlooking a muted indigo and soft lavender nebula, dim subtle holographic console glow, low luminance, eye-friendly dark color palette, makoto shinkai style, highly detailed, masterpiece, best quality',
    negativePrompt:
      'bright white light, neon glare, oversaturated, lens flare, characters, 1boy, 1girl, text, watermark, signature, blurry, lowres',
  },
  {
    id: 'nai-bg-amber',
    title: 'Appartement Cyber-Pluie (Fond)',
    category: 'background',
    targetThemeId: 'amber',
    aspect: '16:9',
    width: 1216,
    height: 832,
    description: 'Salon sombre sous la pluie avec lampe ambrée douce (zéro lumière bleue).',
    prompt:
      'scenery, no humans, dark cozy sci-fi apartment interior at night, rain streaks on panoramic window overlooking muted distant cyberpunk skyline, single soft warm amber desk lamp, deep charcoal shadows, calm lo-fi atmosphere, low contrast, anime background art, masterpiece, best quality',
    negativePrompt:
      'harsh neon, bright pink, bright cyan, blinding lights, people, text, watermark, lowres, messy',
  },
  {
    id: 'nai-bg-crimson',
    title: 'Balcon du Sanctuaire (Fond)',
    category: 'background',
    targetThemeId: 'crimson',
    aspect: '16:9',
    width: 1216,
    height: 832,
    description: 'Balcon gothique-futuriste sous une lune prune tamisée, ambiance BL nocturne.',
    prompt:
      'scenery, no humans, dark moody gothic sci-fi conservatory balcony at midnight, muted plum clouds and pale crescent moon, subtle dusty rose lantern light, soft mist, dark velvet shadows, romantic nocturnal anime background illustration, masterpiece, best quality',
    negativePrompt:
      'daylight, bright sun, harsh red, blood, gore, characters, text, watermark, blurry, lowres',
  },
  {
    id: 'nai-bot-commander',
    title: 'Bot — Commandant Kael (Yaoi / SF)',
    category: 'bot_avatar',
    aspect: '1:1',
    width: 1024,
    height: 1024,
    description: 'Beau jeune homme anime aux cheveux argentés et regard intense, uniforme sombre.',
    prompt:
      '1boy, solo, handsome young man, ikemen, tousled silver-blue hair, sharp tired grey-blue eyes, calm subtle gaze, dark charcoal high-collar sci-fi military coat, dim muted cyan rim lighting, dark slate background, upper body portrait, anime art style, clean lineart, masterpiece, best quality',
    negativePrompt:
      'girl, female, bright background, white background, chibi, bad anatomy, bad hands, extra fingers, text, watermark, lowres',
  },
  {
    id: 'nai-user-pilot',
    title: 'Persona — Ren (Ton Personnage M)',
    category: 'user_avatar',
    aspect: '1:1',
    width: 1024,
    height: 1024,
    description: 'Jeune homme charismatique aux cheveux noirs et yeux ambrés, style anime soigné.',
    prompt:
      '1boy, solo, handsome young man, ikemen, messy dark raven hair, warm amber eyes, subtle confident half-smile, black fitted turtleneck under dark tailored sci-fi jacket, silver chain necklace, soft warm nocturnal rim light, dark moody background, upper body portrait, anime illustration, masterpiece, best quality',
    negativePrompt:
      'girl, female, bright white background, neon glare, bad anatomy, deformed, extra fingers, text, watermark, lowres',
  },
  {
    id: 'nai-bot-android',
    title: 'Bot — Archiviste Android / Médic',
    category: 'bot_avatar',
    aspect: '1:1',
    width: 1024,
    height: 1024,
    description: 'Personnage masculin élégant à lunettes fines et nuque cybernétique discrète.',
    prompt:
      '1boy, solo, handsome young man, ikemen, long dark plum hair tied loosely, delicate half-rim glasses, gentle melancholic expression, subtle glowing cybernetic neck circuit, dark velvet high-neck coat, moody twilight lighting, dark background, anime portrait, masterpiece, best quality',
    negativePrompt:
      'girl, female, harsh bright colors, mecha helmet, bad anatomy, text, watermark, lowres',
  },
];
