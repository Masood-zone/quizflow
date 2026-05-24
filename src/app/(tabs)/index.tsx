import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { TabScreen } from "@/components/layout/TabScreen";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { colors, globalStyles, radii, spacing } from "@/styles/global";
import { Link } from "expo-router";

export default function HomeScreen() {
  return (
    <TabScreen>
      {/* Screen Header */}
      <ScreenHeader
        title="QuizFlow"
        // subtitle="Live quiz arena"
        leftSlot={
          <View style={styles.avatar}>
            <Ionicons name="person" size={22} color={colors.surface} />
          </View>
        }
        rightSlot={
          <View style={styles.iconButton}>
            <Link href="/settings">
              <Ionicons name="settings" size={22} color={colors.text} />
            </Link>
          </View>
        }
      />
      {/* Section Header */}
      <View style={styles.hero}>
        <Text
          style={[
            globalStyles.title,
            {
              textAlign: "center",
              fontSize: 38,

              color: colors.regular,
            },
          ]}
        >
          Multiplayer quizing for the focused mind.
        </Text>
        <Text
          style={[
            globalStyles.subtitle,
            {
              textAlign: "center",
              fontSize: 18,
            },
          ]}
        >
          Join thousands of players in real-time knowledge arenas.
        </Text>
      </View>
      {/* Enter Game Card */}
      <Card cardShadow={false} style={{ borderRadius: radii.xl * 2 }}>
        <View
          style={[
            styles.joinStack,
            {
              gap: spacing.xl,
              paddingTop: spacing.md,
              paddingBottom: spacing.md,
            },
          ]}
        >
          <Input placeholder="Enter room code" autoCapitalize="characters" />
          <Button label="Join Game" variant="primary" />
          <View style={globalStyles.dividerRow}>
            <View style={globalStyles.divider} />
            <Text style={globalStyles.dividerText}>Or</Text>
            <View style={globalStyles.divider} />
          </View>
          <View
            style={{
              flexDirection: "row",
              gap: spacing.sm,
              justifyContent: "center",
            }}
          >
            <Button label="Create Game" variant="ghost" href="/create-game" />
          </View>
        </View>
      </Card>
      {/* Game Features */}
      <SectionHeader label="Game Features" />
      <View
        style={[
          styles.featureStack,
          {
            gap: spacing.xl,
          },
        ]}
      >
        <Card tone="muted" cardShadow={false} border="none">
          <View style={styles.featureRow}>
            <View style={[styles.featureIcon, styles.blueIcon]}>
              <Ionicons name="bar-chart" size={22} color={colors.primary} />
            </View>
            <View style={styles.featureText}>
              <Text style={globalStyles.cardTitle}>Instant Rankings</Text>
              <Text
                style={[
                  globalStyles.cardBody,
                  {
                    fontSize: 16,
                  },
                ]}
              >
                Track your ascent in real-time with live leaderboard updates.
              </Text>
            </View>
          </View>
        </Card>

        <Card tone="muted" cardShadow={false} border="none">
          <View style={styles.featureRow}>
            <View style={[styles.featureIcon, styles.pinkIcon]}>
              <Ionicons name="flash" size={22} color="#8d3fb7" />
            </View>
            <View style={styles.featureText}>
              <Text style={globalStyles.cardTitle}>Power-Ups</Text>
              <Text style={globalStyles.cardBody}>
                Strategize with special abilities to double points or freeze
                opponents.
              </Text>
            </View>
          </View>
        </Card>
      </View>
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  hero: {
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  joinStack: {
    gap: spacing.md,
  },
  sectionHeader: {
    paddingTop: spacing.xs,
  },
  featureStack: {
    gap: spacing.md,
  },
  featureRow: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "flex-start",
  },
  featureIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  blueIcon: {
    backgroundColor: colors.primarySoft,
  },
  pinkIcon: {
    backgroundColor: "#f8b7f0",
  },
  featureText: {
    flex: 1,
    gap: 6,
  },
  communityHero: {
    gap: spacing.sm,
  },
  communityTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
    lineHeight: 28,
  },
});
