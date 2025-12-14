export default {
  expo: {
    name: "aware",
    slug: "aware",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    scheme: "aware", // Deep linking scheme for Expo Router
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.phuongvo.aware",
      infoPlist: {
        UIBackgroundModes: ["audio"], // Enable background audio for Focus Mode
      },
    },
    android: {
      package: "com.phuongvo.aware",
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff",
      },
      edgeToEdgeEnabled: true,
    },
    web: {
      favicon: "./assets/favicon.png",
      bundler: "metro",
    },
    plugins: [
      "expo-sqlite",
      "expo-router", // File-based routing
      "@react-native-firebase/app",
      "@react-native-firebase/messaging",
      [
        "@sentry/react-native/expo",
        {
          url: "https://sentry.io/",
          project: "react-native",
          organization: "appcandieu",
        },
      ],
    ],
    experiments: {
      typedRoutes: true, // Enable TypeScript autocomplete for routes
    },
  },
};
