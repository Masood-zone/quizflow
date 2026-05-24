import { TabScreen } from "@/components/layout/TabScreen";
import { ScreenHeader } from "@/components/ScreenHeader";
import { Card } from "@/components/ui/Card";
import { PlayersGrid } from "@/components/lobby/PlayersGrid";
import { colors, globalStyles, radii, spacing } from "@/styles/global";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/ui/Button";

export default function LobbyScreen() {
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
      {/* Lobby Status Section */}
      <View
        style={[
          styles.featureStack,
          {
            gap: spacing.xl,
            marginTop: spacing.lg,
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          },
        ]}
      >
        {/* Lobby text */}
        <View
          style={[
            globalStyles.chip,
            styles.statusChip,
            {
              flexDirection: "row",
              gap: spacing.sm,
            },
          ]}
        >
          <Text style={[globalStyles.chipText]}>
            <Ionicons name="star" size={16} />
          </Text>
          <Text style={[globalStyles.chipText]}>Lobby status: waiting</Text>
        </View>
        {/* Room code */}
        <View
          style={{
            flexDirection: "column",
            alignItems: "center",
            gap: spacing.sm,
          }}
        >
          <Text
            style={[
              globalStyles.subtitle,
              {
                fontWeight: "600",
                fontSize: 20,
              },
            ]}
          >
            Room Code
          </Text>
          <Card
            style={{
              borderRadius: radii.xl * 2,
              backgroundColor: colors.primarySoft,
              width: 360,
              alignItems: "center",
              gap: spacing.md,
            }}
            cardShadow={false}
            border="none"
          >
            <Text
              style={{
                fontWeight: "900",
                fontSize: 52,
                textTransform: "uppercase",
                color: colors.text,
                letterSpacing: 4,
              }}
            >
              QF-2024
            </Text>
            <Text
              style={[
                globalStyles.subtitle,
                {
                  color: colors.text,
                  fontSize: 16,
                  fontWeight: "700",
                  flexDirection: "row",
                  gap: spacing.md,
                },
              ]}
            >
              <Ionicons name="copy" size={18} />
              <Text>Tap to copy link</Text>
            </Text>
          </Card>
        </View>
      </View>
      {/* Players Section */}
      <PlayersGrid />
      {/* Footer Section */}
      <View
        style={{
          flexDirection: "column",
          alignItems: "center",
          gap: spacing.lg,
          marginTop: spacing.md,
        }}
      >
        <Button
          label="Start Game"
          variant="primary"
          fullWidth
          icon={
            <Ionicons name="play-circle" size={28} color={colors.surface} />
          }
        />
        <View
          style={{
            flexDirection: "row",
            gap: spacing.sm,
            justifyContent: "center",
            marginVertical: spacing.md,
          }}
        >
          <Ionicons name="exit-outline" size={24} color={colors.danger} />
          <Text
            style={{
              color: colors.danger,
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            Leave Lobby
          </Text>
        </View>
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
  featureStack: {
    gap: spacing.md,
  },
  statusChip: {
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "center",
  },
});
