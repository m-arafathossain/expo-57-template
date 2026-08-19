import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'expo-template',
  slug: 'expo-template',
  version: '1.0.0',
  orientation: 'portrait',

  icon: './assets/images/icon.png',

  scheme: 'tintapp',

  userInterfaceStyle: 'automatic',

  ios: {
    icon: './assets/expo.icon',
  },

  android: {
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },

    predictiveBackGestureEnabled: false,
  },

  web: {
    output: 'single',
    favicon: './assets/images/favicon.png',
  },

  plugins: [
    [
      'expo-splash-screen',
      {
        backgroundColor: '#208AEF',
        image: './assets/images/icon.png',
        imageWidth: 76,
      },
    ],
  ],

  experiments: {
    reactCompiler: true,
  },
};

export default config;
