export type NexoraThemeId =
  | 'cyber-blue'
  | 'green-lime'
  | 'lemon-yellow'
  | 'rainbow'
  | 'electric-violet'
  | 'void-purple'
  | 'cyber-teal'
  | 'golden-hour';

export interface NexoraThemeDefinition {
  id: NexoraThemeId;
  name: string;
  badgeText?: string;
  swatchGradient: string;
  description: string;
}

export const DEFAULT_THEME_ID: NexoraThemeId = 'cyber-blue';
export const THEME_STORAGE_KEY = 'nexora-theme';

export const NEXORA_THEMES: NexoraThemeDefinition[] = [
  {
    id: 'cyber-blue',
    name: 'Cyber Blue',
    badgeText: 'Main',
    swatchGradient: 'linear-gradient(135deg, #2563EB, #22D3EE, #8B5CF6)',
    description: 'Deep navy canvas with electric blue, cyan, and violet accents.',
  },
  {
    id: 'green-lime',
    name: 'Green Lime',
    swatchGradient: 'linear-gradient(135deg, #84CC16, #A3E635, #10B981)',
    description: 'Dark emerald obsidian with luminous botanical green lime highlights.',
  },
  {
    id: 'lemon-yellow',
    name: 'Lemon Yellow',
    swatchGradient: 'linear-gradient(135deg, #FACC15, #FEF08A, #F59E0B)',
    description: 'Warm midnight slate paired with crisp lemon yellow and gold accents.',
  },
  {
    id: 'rainbow',
    name: 'Rainbow',
    swatchGradient:
      'linear-gradient(135deg, #22D3EE 0%, #A3E635 28%, #FACC15 55%, #FB7185 80%, #A78BFA 100%)',
    description: 'Full prismatic spectrum highlights across dark futuristic glass.',
  },
  {
    id: 'electric-violet',
    name: 'Electric Violet',
    swatchGradient: 'linear-gradient(135deg, #7C3AED, #C084FC, #EC4899)',
    description: 'Deep cosmic indigo with vibrant violet and magenta accents.',
  },
  {
    id: 'void-purple',
    name: 'Void Purple',
    swatchGradient: 'linear-gradient(135deg, #3B0764, #9333EA, #E879F9)',
    description: 'Ultra-dark obsidian void paired with luminous amethyst and orchid tones.',
  },
  {
    id: 'cyber-teal',
    name: 'Cyber Teal',
    swatchGradient: 'linear-gradient(135deg, #0F766E, #14B8A6, #5EEAD4)',
    description: 'Deep marine slate accented with crisp cyan-teal and seafoam highlights.',
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    swatchGradient: 'linear-gradient(135deg, #EA580C, #F59E0B, #FDE68A)',
    description: 'Warm dusk espresso canvas illuminated by sunset amber and warm gold.',
  },
];

export function isValidThemeId(value: string | null | undefined): value is NexoraThemeId {
  return NEXORA_THEMES.some((theme) => theme.id === value);
}

export function resolveInitialThemeId(storedValue: string | null | undefined): NexoraThemeId {
  return isValidThemeId(storedValue) ? storedValue : DEFAULT_THEME_ID;
}

export function getThemeDefinition(themeId: NexoraThemeId): NexoraThemeDefinition {
  return NEXORA_THEMES.find((theme) => theme.id === themeId) ?? NEXORA_THEMES[0];
}
