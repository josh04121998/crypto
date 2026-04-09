import { defaultConfig } from '@tamagui/config/v4';
import { createTamagui } from 'tamagui';

const config = createTamagui({
  ...defaultConfig,
  defaultTheme: 'dark',
  themes: {
    ...defaultConfig.themes,
    dark: {
      ...defaultConfig.themes.dark,
      background: '#050816',
      backgroundHover: '#0D1325',
      color: '#FFFFFF',
      colorFocus: '#FFFFFF',
      borderColor: '#1C2744',
      green10: '#3DDC97',
    },
  },
});

export type AppTamaguiConfig = typeof config;

export default config;
