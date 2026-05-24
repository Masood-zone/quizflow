import { forwardRef } from "react";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

import { colors, fonts, radii, spacing, typography } from "@/styles/global";

type InputProps = TextInputProps & {
  label?: string;
  helperText?: string;
  errorText?: string;
};

export const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, helperText, errorText, style, ...props },
  ref,
) {
  const helper = errorText ?? helperText;
  const helperStyle = errorText ? styles.errorText : styles.helperText;

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput ref={ref} placeholderTextColor={colors.muted} style={[styles.input, style]} {...props} />
      {helper ? <Text style={helperStyle}>{helper}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  label: {
    color: colors.text,
    fontSize: typography.caption,
    fontFamily: fonts.extraBold,
    fontWeight: "800",
    letterSpacing: 1.1,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.pill,
    borderWidth: 1,
    color: colors.text,
    fontSize: typography.body,
    fontFamily: fonts.regular,
    minHeight: 52,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  helperText: {
    color: colors.muted,
    fontSize: typography.caption,
    fontFamily: fonts.regular,
  },
  errorText: {
    color: colors.danger,
    fontSize: typography.caption,
    fontFamily: fonts.bold,
    fontWeight: "700",
  },
});