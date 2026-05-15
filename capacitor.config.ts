import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.vite.sample',
  appName: 'vite-project',
  webDir: 'dist',
  server: {
    // url: "http://localhost:5173",
    // url: "http://localhost:5173/index-partner.html",
    // cleartext: true,
    url: "https://rewardsgram.in",
    // url: "https://partner.rewardsgram.in",
    androidScheme: "https"
  },
  // plugins: {
  //   EdgeToEdge: {
  //     backgroundColor: "#000000",
  //   },
  // },
};

export default config;
