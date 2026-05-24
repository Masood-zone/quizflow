import { StyleSheet } from "react-native";

export const colors = {
  background: "#f4f1ff",
  backgroundMuted: "#f6f6f6",
  surface: "#ffffff",
  surfaceMuted: "#edf0ff",
  primary: "#2e6df6",
  primarySoft: "#dce6ff",
  secondary: "#7d8cff",
  text: "#2337d1",
  regular: "#000000",
  muted: "#66708d",
  border: "#d9def2",
  success: "#17b26a",
  warning: "#c88700",
  danger: "#d64545",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radii = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 28,
  pill: 999,
};

export const typography = {
  display: 40,
  heading: 18,
  body: 16,
  caption: 13,
};

export const fonts = {
  regular: "PlusJakartaSans_400Regular",
  medium: "PlusJakartaSans_500Medium",
  semiBold: "PlusJakartaSans_600SemiBold",
  bold: "PlusJakartaSans_700Bold",
  extraBold: "PlusJakartaSans_800ExtraBold",
};

export const shadows = {
  card: {
    shadowColor: "#0f1a45",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
};

export const theme = {
  colors,
  spacing,
  radii,
  typography,
  fonts,
  shadows,
};

export const globalStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.backgroundMuted,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md,
  },
  headerGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    flex: 1,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 22,
    fontFamily: fonts.extraBold,
    fontWeight: "900",
    letterSpacing: -0.8,
  },
  headerSubtitle: {
    color: colors.muted,
    fontSize: typography.caption,
    fontFamily: fonts.bold,
    fontWeight: "700",
    letterSpacing: 1.1,
    textTransform: "uppercase",
  },
  title: {
    color: colors.text,
    fontSize: typography.display,
    fontFamily: fonts.extraBold,
    fontWeight: "900",
    letterSpacing: -1.2,
    lineHeight: 44,
  },
  subtitle: {
    color: colors.muted,
    fontSize: typography.body,
    fontFamily: fonts.regular,
    lineHeight: 24,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: typography.caption,
    fontFamily: fonts.extraBold,
    fontWeight: "800",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  sectionLabel: {
    color: colors.muted,
    fontSize: typography.caption,
    fontFamily: fonts.extraBold,
    fontWeight: "800",
    letterSpacing: 1.8,
    textTransform: "uppercase",
  },
  sectionTitle: {
    color: colors.text,
    fontSize: typography.heading,
    fontFamily: fonts.extraBold,
    fontWeight: "800",
  },
  sectionBody: {
    color: colors.muted,
    fontSize: 15,
    fontFamily: fonts.regular,
    lineHeight: 22,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.xl,
    borderWidth: 1,
    padding: 20,
    ...shadows.card,
  },
  cardMuted: {
    backgroundColor: colors.surfaceMuted,
  },
  cardTitle: {
    color: colors.text,
    fontSize: typography.heading,
    fontFamily: fonts.extraBold,
    fontWeight: "800",
  },
  cardBody: {
    color: colors.muted,
    fontSize: 15,
    fontFamily: fonts.regular,
    lineHeight: 22,
  },
  inputLabel: {
    color: colors.text,
    fontSize: typography.caption,
    fontFamily: fonts.extraBold,
    fontWeight: "800",
    letterSpacing: 1.1,
    textTransform: "uppercase",
  },
  inputField: {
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
  inputHelper: {
    color: colors.muted,
    fontSize: typography.caption,
    fontFamily: fonts.regular,
  },
  button: {
    alignItems: "center",
    borderRadius: radii.pill,
    flexDirection: "row",
    justifyContent: "center",
    minHeight: 52,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonSecondary: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  buttonGhost: {
    backgroundColor: "transparent",
  },
  buttonText: {
    fontSize: typography.body,
    fontFamily: fonts.bold,
    fontWeight: "800",
  },
  buttonTextPrimary: {
    color: colors.surface,
  },
  buttonTextSecondary: {
    color: colors.text,
  },
  chip: {
    alignSelf: "flex-start",
    backgroundColor: colors.primarySoft,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  chipText: {
    color: colors.primary,
    fontSize: typography.caption,
    fontFamily: fonts.extraBold,
    fontWeight: "800",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    color: colors.text,
    fontSize: typography.caption,
    fontFamily: fonts.extraBold,
    fontWeight: "800",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  emptyState: {
    color: colors.muted,
    fontSize: typography.body,
    fontFamily: fonts.regular,
  },
});
