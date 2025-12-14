import React from "react";
import { Platform } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { SplashScreen as SplashComp } from "containers";
import { View, Text } from "components/common";
import { useState, useEffect } from "react";

import { Stack } from "expo-router";

import WrappeProvider from "providers/WrapperProvider";

import { SplashScreen } from "expo-router";

import * as Sentry from "@sentry/react-native";

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  sendDefaultPii: true,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [
    Sentry.mobileReplayIntegration(),
    Sentry.feedbackIntegration(),
  ],
  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__,
});
SplashScreen.preventAutoHideAsync();

export default Sentry.wrap(() => {
  const isWaiting = true;
  const [animated, $animated] = useState(false);
  // const [loaded] = useFonts({
  //   // AvenirNextRegular: require("../assets/fonts/AvenirNext-Regular.ttf"),
  //   // AvenirNextDemiBold: require("../assets/fonts/AvenirNext-DemiBold.ttf"),
  //   // AvenirNextMedium: require("../assets/fonts/AvenirNext-Medium.ttf"),
  // });

  useEffect(() => {
    async function prepare() {
      try {
        console.log("App Is Loading");
        if (Platform.OS === "ios") {
          await new Promise((resolve) => setTimeout(resolve, 3000));
        }
        // await new Promise((resolve) => setTimeout(resolve, 3000));
      } catch (e) {
        console.warn(e);
      } finally {
        // Tell the application to render
        console.log("App Is Ready");
        $animated(true);
      }
    }
    prepare();
  }, []);

  useEffect(() => {
    console.log("animated", animated);
    SplashScreen.hideAsync();
  }, [animated]);
  if (!animated && Platform.OS === "ios") {
    // if (!animated) {
    return (
      <View>
        <SplashComp />
      </View>
    );
  }
  return (
    <GestureHandlerRootView>
      <WrappeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />

          {/* <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> */}
        </Stack>
      </WrappeProvider>
    </GestureHandlerRootView>
  );
});
