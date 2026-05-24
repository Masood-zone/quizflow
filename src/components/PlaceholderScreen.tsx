import { ReactNode } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/SectionHeader";
import { colors, globalStyles, spacing } from "@/styles/global";

type ScreenAction = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
};

type ScreenSection = {
  title: string;
  body: string;
};

type PlaceholderScreenProps = {
  eyebrow: string;
  title: string;
  description: string;
  sections: ScreenSection[];
  actions: ScreenAction[];
  footerNote?: string;
  children?: ReactNode;
};

export function PlaceholderScreen({
  eyebrow,
  title,
  description,
  sections,
  actions,
  footerNote,
  children,
}: PlaceholderScreenProps) {
  return (
    <ScrollView
      style={globalStyles.safeArea}
      contentContainerStyle={globalStyles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <Text style={globalStyles.eyebrow}>{eyebrow}</Text>
        <Text style={globalStyles.title}>{title}</Text>
        <Text style={globalStyles.subtitle}>{description}</Text>
      </View>

      <View style={styles.cardStack}>
        {sections.map((section) => (
          <Card key={section.title}>
            <SectionHeader title={section.title} description={section.body} />
          </Card>
        ))}

        {children}

        <View style={styles.actionsRow}>
          {actions.map((action) => (
            <Button
              key={action.label}
              label={action.label}
              href={action.href}
              variant={action.variant ?? "primary"}
            />
          ))}
        </View>

        {footerNote ? <Text style={styles.footerNote}>{footerNote}</Text> : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.md,
  },
  cardStack: {
    gap: spacing.lg,
  },
  actionsRow: {
    gap: spacing.sm,
    marginTop: 8,
  },
  footerNote: {
    color: colors.muted,
    fontSize: 13,
    textAlign: "center",
    paddingTop: 4,
  },
});