/**
 * Tab Layout
 *
 * Bottom tab navigation for main app screens
 */

import React from "react";
import { Text } from "react-native";
import { Tabs } from "expo-router";
import { colors } from "gstyles";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: colors.gray02,
        },
        headerStyle: {
          backgroundColor: colors.white,
          borderBottomWidth: 1,
          borderBottomColor: colors.gray02,
        },
        headerTitleStyle: {
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Today",
          tabBarIcon: ({ color }) => <TabIcon name="📅" color={color} />,
        }}
      />
      <Tabs.Screen
        name="blocks"
        options={{
          title: "Blocks",
          tabBarIcon: ({ color }) => <TabIcon name="📦" color={color} />,
        }}
      />
      <Tabs.Screen
        name="focus"
        options={{
          title: "Focus",
          tabBarIcon: ({ color }) => <TabIcon name="🎯" color={color} />,
        }}
      />
      <Tabs.Screen
        name="reflection"
        options={{
          title: "Reflection",
          tabBarIcon: ({ color }) => <TabIcon name="🌙" color={color} />,
        }}
      />
    </Tabs>
  );
}

function TabIcon({ name }: { name: string; color: string }) {
  return <Text style={{ fontSize: 24 }}>{name}</Text>;
}
