import type { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'PulseBybit',
  slug: 'pulse-bybit-alerts',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'dark',
  backgroundColor: '#090D16',
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.pulsebybit.alerts',
  },
  android: {
    package: 'com.pulsebybit.alerts',
    adaptiveIcon: {
      backgroundColor: '#0B0F19',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    permissions: [
      'android.permission.INTERNET',
      'android.permission.POST_NOTIFICATIONS',
      'android.permission.FOREGROUND_SERVICE',
      'android.permission.FOREGROUND_SERVICE_DATA_SYNC',
      'android.permission.VIBRATE',
      'android.permission.WAKE_LOCK',
    ],
    predictiveBackGestureEnabled: false,
  },
  web: {
    favicon: './assets/favicon.png',
  },
  plugins: [
    'expo-sqlite',
    'expo-background-task',
    'expo-font',
    [
      'expo-notifications',
      {
        icon: './assets/notification-icon.png',
        color: '#F59E0B',
        defaultChannel: 'bullish-alerts',
        sounds: [
          './assets/sounds/bullish_alert.wav',
          './assets/sounds/bearish_alert.wav',
        ],
      },
    ],
    './plugins/withAndroidMonitorService',
  ],
  extra: {
    bybitRestUrl:
      process.env.EXPO_PUBLIC_BYBIT_REST_URL || 'https://api.bybit.com',
    bybitWsUrl:
      process.env.EXPO_PUBLIC_BYBIT_WS_URL ||
      'wss://stream.bybit.com/v5/public/spot',
  },
});
