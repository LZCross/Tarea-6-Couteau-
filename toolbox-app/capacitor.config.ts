import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.lizander.toolboxapp',
  appName: 'Toolbox App',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;
