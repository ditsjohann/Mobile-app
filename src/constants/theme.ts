import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export const Palette = {
  light: {
    background: '#FBF8F3',
    surface: '#FFFFFF',
    surfaceAlt: '#F4EFE7',
    text: '#1B1A17',
    textSecondary: '#6B665E',
    textMuted: '#9A948A',
    border: '#ECE6DC',
    accent: '#FF5A2C',
    accentSoft: '#FFE7DE',
    success: '#16A36A',
    successSoft: '#DDF5EA',
    star: '#FFB020',
    danger: '#E5484D',
  },
  dark: {
    background: '#0F0E0C',
    surface: '#1A1916',
    surfaceAlt: '#24221E',
    text: '#F5F1EA',
    textSecondary: '#ABA59B',
    textMuted: '#77726A',
    border: '#2C2A25',
    accent: '#FF7246',
    accentSoft: '#3A2119',
    success: '#3DD68C',
    successSoft: '#11301F',
    star: '#FFC043',
    danger: '#FF6369',
  },
} as const;

export type Colors = { [K in keyof (typeof Palette)['light']]: string };

export const Space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28, xxxl: 40 } as const;
export const Radius = { sm: 10, md: 14, lg: 20, xl: 28, pill: 999 } as const;
export const MaxWidth = 640;

export const Fonts = {
  display: 'Fraunces_700Bold',
  displaySemi: 'Fraunces_600SemiBold',
  body: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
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
  | 'food';

export const Categories: Record<
  CategoryId,
  { label: string; icon: IconName; gradient: [string, string]; tint: string }
> = {
  skill: { label: 'Skill', icon: 'construct', gradient: ['#FF8A4C', '#F2453D'], tint: '#F2603D' },
  history: { label: 'History', icon: 'hourglass', gradient: ['#C99A5B', '#7A4B22'], tint: '#A8743C' },
  creativity: { label: 'Creativity', icon: 'color-palette', gradient: ['#B86BFF', '#5B4BFF'], tint: '#8A5BFF' },
  movement: { label: 'Movement', icon: 'body', gradient: ['#2BD4A4', '#0B8F6A'], tint: '#12A57C' },
  dance: { label: 'Dance', icon: 'musical-notes', gradient: ['#FF6FB0', '#D12F7E'], tint: '#E5418F' },
  science: { label: 'Science', icon: 'flask', gradient: ['#47B2FF', '#2B5BF2'], tint: '#3480F5' },
  mind: { label: 'Mind', icon: 'leaf', gradient: ['#8FD18F', '#2F8A5E'], tint: '#46A06C' },
  language: { label: 'Language', icon: 'chatbubbles', gradient: ['#FFC94D', '#FF8A2B'], tint: '#F29A1F' },
  food: { label: 'Food', icon: 'restaurant', gradient: ['#FF8A65', '#C8432A'], tint: '#E0613F' },
};
