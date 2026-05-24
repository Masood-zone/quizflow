import { ReactNode } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

import { colors, radii, shadows, spacing } from "@/styles/global";

type CardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  tone?: "default" | "muted";
  cardShadow?: boolean;
  border?: "default" | "none";
};

export function Card({ children, style, tone = "default", cardShadow = true, border = "default" }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        border === "default" && styles.border,
        cardShadow && styles.shadow,
        tone === "muted" && styles.muted,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing.xl,
  },
  border: {
    borderColor: colors.border,
    borderWidth: 1,
  },
  shadow: {
    ...shadows.card,
  },
  muted: {
    backgroundColor: colors.surfaceMuted,
  },
});