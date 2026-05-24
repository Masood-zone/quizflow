import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { ScreenFrame } from "@/components/layout/ScreenFrame";
import { colors, globalStyles, radii, spacing } from "@/styles/global";

const SettingsScreen = () => {
  const router = useRouter();

  return (
    <ScreenFrame
      contentContainerStyle={{
        gap: spacing.md,
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xl,
      }}
    >
      <View
        style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}
      >
        <Pressable
          onPress={() => router.replace("/")}
          style={({ pressed }) => [
            {
              width: 44,
              height: 44,
              borderRadius: radii.pill,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
            },
            pressed && { opacity: 0.85 },
          ]}
        >
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </Pressable>

        <Text style={globalStyles.eyebrow}>Account</Text>
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={globalStyles.title}>Settings</Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[globalStyles.subtitle, { color: colors.muted }]}>
          Manage your profile and app preferences.
        </Text>
      </View>
    </ScreenFrame>
  );
};

export default SettingsScreen;
