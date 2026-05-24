import { Href, Link } from "expo-router";
import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View, ViewStyle } from "react-native";

import { colors, fonts, radii, spacing, typography } from "@/styles/global";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonIconPosition = "left" | "right";

type ButtonProps = {
  label: string;
  href?: Href;
  onPress?: () => void;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  icon?: ReactNode;
  iconPosition?: ButtonIconPosition;
  leftIcon?: ReactNode;
};

export function Button({
  label,
  href,
  onPress,
  variant = "primary",
  fullWidth = true,
  disabled = false,
  style,
  icon,
  iconPosition = "left",
  leftIcon,
}: ButtonProps) {
  const resolvedIcon = icon ?? leftIcon;
  const resolvedIconPosition = icon ? iconPosition : "left";

  const content = (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" && styles.primary,
        variant === "secondary" && styles.secondary,
        variant === "ghost" && styles.ghost,
        fullWidth && styles.fullWidth,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {resolvedIcon && resolvedIconPosition === "left" ? (
        <View style={styles.iconSlot}>{resolvedIcon}</View>
      ) : null}
      <Text
        style={[
          styles.label,
          variant === "primary" && styles.primaryLabel,
          variant === "secondary" && styles.secondaryLabel,
          variant === "ghost" && styles.ghostLabel,
        ]}
      >
        {label}
      </Text>
      {resolvedIcon && resolvedIconPosition === "right" ? (
        <View style={styles.iconSlot}>{resolvedIcon}</View>
      ) : null}
    </Pressable>
  );

  if (href) {
    return (
      <Link href={href} asChild>
        {content}
      </Link>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    borderRadius: radii.pill,
    flexDirection: "row",
    justifyContent: "center",
    minHeight: 52,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  fullWidth: {
    width: "100%",
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  ghost: {
    backgroundColor: "transparent",
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.55,
  },
  iconSlot: {
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  label: {
    fontSize: typography.body,
    fontFamily: fonts.bold,
    fontWeight: "800",
  },
  primaryLabel: {
    color: colors.surface,
  },
  secondaryLabel: {
    color: colors.text,
  },
  ghostLabel: {
    color: colors.primary,
  },
});
