import { StyleSheet, Text, View } from "react-native";

import { colors, globalStyles, spacing } from "@/styles/global";

type SectionHeaderProps = {
  label?: string;
  title?: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({ label, title, description, align = "left" }: SectionHeaderProps) {
  return (
    <View style={[styles.container, align === "center" && styles.center]}>
      {label ? <Text style={globalStyles.sectionLabel}>{label}</Text> : null}
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  center: {
    alignItems: "center",
    textAlign: "center",
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: -0.4,
  },
  description: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
});