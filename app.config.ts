import { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'Sow',
  slug: 'sow',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  scheme: 'sow',
  plugins: ['expo-router'],
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'app.sow.garden',
  },
  android: {
    package: 'app.sow.garden',
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#2D6A4F',
    },
  },
  web: {
    bundler: 'metro',
    output: 'static',
    favicon: './assets/favicon.png',
  },
};

export default config;
