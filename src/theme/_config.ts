import type { ThemeConfiguration } from '@/theme/types/config';

import { DarkTheme, DefaultTheme } from '@react-navigation/native';

export const enum Variant {
  DARK = 'dark',
}

const colorsLight = {
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#FAFAFA',
  gray100: '#F4F4F5',
  gray200: '#E4E4E7',
  gray300: '#D4D4D8',
  gray400: '#A1A1AA',
  gray500: '#71717A',
  gray600: '#52525B',
  gray700: '#3F3F46',
  gray800: '#27272A',
  gray900: '#18181B',
  purple100: '#E1E1EF',
  purple50: '#1B1A23',
  purple500: '#9333EA',
  red500: '#C13333',
  yellow400: '#FACC15',
  yellow500: '#EAB308',
  skeleton: '#A1A1A1',
} as const;

const colorsDark = {
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#09090B',
  gray100: '#18181B',
  gray200: '#27272A',
  gray300: '#3F3F46',
  gray400: '#52525B',
  gray500: '#71717A',
  gray600: '#A1A1AA',
  gray700: '#D4D4D8',
  gray800: '#E4E4E7',
  gray900: '#F4F4F5',
  purple100: '#252732',
  purple50: '#1B1A23',
  purple500: '#A855F7',
  red500: '#C13333',
  yellow400: '#FACC15',
  yellow500: '#EAB308',
  skeleton: '#303030',
} as const;

const sizes = [4, 8, 12, 14, 16, 18, 20, 24, 32, 40, 80] as const;

export const config = {
  backgrounds: colorsLight,
  borders: {
    colors: colorsLight,
    radius: [4, 16],
    widths: [1, 2],
  },
  colors: colorsLight,
  fonts: {
    colors: colorsLight,
    sizes,
  },
  gutters: sizes,
  navigationColors: {
    ...DefaultTheme.colors,
    background: colorsLight.gray50,
    card: colorsLight.gray50,
  },
  variants: {
    dark: {
      backgrounds: colorsDark,
      borders: {
        colors: colorsDark,
      },
      colors: colorsDark,
      fonts: {
        colors: colorsDark,
      },
      navigationColors: {
        ...DarkTheme.colors,
        background: colorsDark.purple50,
        card: colorsDark.purple50,
      },
    },
  },
} as const satisfies ThemeConfiguration;
