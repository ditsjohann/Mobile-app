import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type IconName = ComponentProps<typeof Ionicons>['name'];

/**
 * Daily Spark design language: a tear-off calendar page.
 * Ink on paper, sharp corners, flat color blocks, one signal yellow.
 */
export const Palette = {
  light: {
    background: '#F3F3EE',
    surface: '#FFFFFF',
    surfaceAlt: '#E8E8E1',
    text: '#111110',
    textSecondary: '#55554F',
    textMuted: '#8A8A83',
    border: '#D9D9D1',
    line: '#111110',
    accent: '#FFD21F',
    onAccent: '#111110',
    success: '#16884A',
    successSoft: '#D8F0E1',
    danger: '#D92D2F',
    dangerSoft: '#FADCDC',
    star: '#111110',
  },
  dark: {
    background: '#0F0F0E',
    surface: '#191918',
    surfaceAlt: '#262624',
    text: '#F1F1EB',
    textSecondary: '#A9A9A1',
    textMuted: '#6F6F69',
    border: '#2E2E2B',
    line: '#F1F1EB',
    accent: '#FFD21F',
    onAccent: '#111110',
    success: '#40D98D',
    successSoft: '#11301F',
    danger: '#FF5D5F',
    dangerSoft: '#3A1516',
    star: '#FFD21F',
  },
} as const;

export type Colors = { [K in keyof (typeof Palette)['light']]: string };

export const INK = '#111110';
export const PAPER = '#FFFFFF';

export const Space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28, xxxl: 40 } as const;
export const Radius = { sm: 2, md: 3, lg: 4, xl: 6, pill: 999 } as const;
export const Stroke = { hair: 1, line: 1.5, bold: 2 } as const;
export const MaxWidth = 720;

export const Fonts = {
  display: 'BigShouldersDisplay_900Black',
  displayBold: 'BigShouldersDisplay_800ExtraBold',
  body: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  mono: 'JetBrainsMono_500Medium',
  monoBold: 'JetBrainsMono_700Bold',
} as const;

export type CategoryId =
  | 'skill'
  | 'history'
  | 'creativity'
  | 'movement'
  | 'dance'
  | 'science'
  | 'mind'
  | 'language'
  | 'food'
  | 'music'
  | 'nature'
  | 'money'
  | 'tech'
  | 'culture';

export const CATEGORY_IDS: CategoryId[] = [
  'skill',
  'history',
  'creativity',
  'movement',
  'dance',
  'science',
  'mind',
  'language',
  'food',
  'music',
  'nature',
  'money',
  'tech',
  'culture',
];

/** Flat poster colors. Text on them is always ink. */
export const Categories: Record<CategoryId, { label: string; icon: IconName; tint: string; blurb: string }> = {
  skill: { label: 'Skill', icon: 'construct', tint: '#FF8A4C', blurb: 'Knots, tricks, hands-on know-how' },
  history: { label: 'History', icon: 'hourglass', tint: '#D8B283', blurb: 'Moments that changed the world' },
  creativity: { label: 'Creativity', icon: 'color-palette', tint: '#B9A3FF', blurb: 'Drawing, writing, color' },
  movement: { label: 'Movement', icon: 'body', tint: '#46DB9C', blurb: 'Strength, mobility, posture' },
  dance: { label: 'Dance', icon: 'footsteps', tint: '#FF94C8', blurb: 'Steps you can use tonight' },
  science: { label: 'Science', icon: 'flask', tint: '#62B9FF', blurb: 'How the world actually works' },
  mind: { label: 'Mind', icon: 'leaf', tint: '#AEBBD0', blurb: 'Calm, focus, wellbeing' },
  language: { label: 'Language', icon: 'chatbubbles', tint: '#FFB443', blurb: 'Words, signs, alphabets' },
  food: { label: 'Food', icon: 'restaurant', tint: '#FF7070', blurb: 'Kitchen skills and food science' },
  music: { label: 'Music', icon: 'musical-notes', tint: '#3FD0C9', blurb: 'Rhythm, chords, listening' },
  nature: { label: 'Nature', icon: 'flower', tint: '#A8C66C', blurb: 'Trees, birds, weather, outdoors' },
  money: { label: 'Money', icon: 'wallet', tint: '#E3E86A', blurb: 'Saving, budgeting, smart choices' },
  tech: { label: 'Tech', icon: 'hardware-chip', tint: '#9AA7FF', blurb: 'Digital skills and how computers think' },
  culture: { label: 'Culture', icon: 'earth', tint: '#E9A07A', blurb: 'Customs, festivals, ideas worldwide' },
};
