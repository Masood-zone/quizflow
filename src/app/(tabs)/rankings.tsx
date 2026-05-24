import { useEffect, useMemo, useState } from "react";

import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

import { TabScreen } from "@/components/layout/TabScreen";
import { ScreenHeader } from "@/components/ScreenHeader";
import { Card } from "@/components/ui/Card";
import { sampleRankings, type UserRankings } from "@/lib/data";
import { colors, globalStyles, radii, spacing } from "@/styles/global";

const podiumEntries = [
  {
    player: sampleRankings[1],
    rank: 2 as const,
    targetHeight: 132,
    delay: 120,
  },
  {
    player: sampleRankings[0],
    rank: 1 as const,
    targetHeight: 176,
    delay: 240,
  },
  {
    player: sampleRankings[2],
    rank: 3 as const,
    targetHeight: 112,
    delay: 360,
  },
];

const playerRows = sampleRankings.slice(3);

const confettiPalette = [
  colors.primary,
  colors.secondary,
  colors.success,
  colors.warning,
  "#ff6b8b",
  "#8b7dff",
];

const confettiPieces = Array.from({ length: 12 }, (_, index) => {
  const angle = (index / 12) * Math.PI * 2;
  return {
    angle,
    distance: 52 + (index % 3) * 10,
    size: 5 + (index % 2),
    color: confettiPalette[index % confettiPalette.length],
    delay: index * 24,
  };
});

type AnimatedPodiumEntryProps = {
  player: UserRankings;
  rank: 1 | 2 | 3;
  targetHeight: number;
  delay: number;
};

function startCountUp(
  target: number,
  delay: number,
  duration: number,
  onUpdate: (value: number) => void,
) {
  let intervalHandle: ReturnType<typeof setInterval> | undefined;

  const timeoutHandle = setTimeout(() => {
    const startTime = Date.now();
    onUpdate(0);

    intervalHandle = setInterval(() => {
      const progress = Math.min(1, (Date.now() - startTime) / duration);
      onUpdate(Math.round(target * progress));

      if (progress >= 1) {
        if (intervalHandle) {
          clearInterval(intervalHandle);
        }
      }
    }, 16);
  }, delay);

  return () => {
    clearTimeout(timeoutHandle);

    if (intervalHandle) {
      clearInterval(intervalHandle);
    }
  };
}

function ConfettiParticle({
  angle,
  color,
  distance,
  size,
  progress,
}: {
  angle: number;
  color: string;
  distance: number;
  size: number;
  progress: SharedValue<number>;
}) {
  const animatedStyle = useAnimatedStyle(() => {
    const burst = progress.value;
    const travel = distance * interpolate(burst, [0, 1], [0.25, 1]);

    return {
      opacity: interpolate(burst, [0, 0.12, 1], [0, 1, 0.95]),
      transform: [
        { translateX: Math.cos(angle) * travel },
        { translateY: Math.sin(angle) * travel - 16 },
        { rotate: `${interpolate(burst, [0, 1], [0, 360])}deg` },
        { scale: interpolate(burst, [0, 0.2, 1], [0.4, 1, 0.85]) },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        styles.confettiParticle,
        { backgroundColor: color, width: size, height: size },
        animatedStyle,
      ]}
    />
  );
}

function AnimatedPodiumEntry({
  player,
  rank,
  targetHeight,
  delay,
}: AnimatedPodiumEntryProps) {
  const entryProgress = useSharedValue(0);
  const confettiProgress = useSharedValue(0);
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    entryProgress.value = withDelay(
      delay,
      withTiming(1, {
        duration: 720,
        easing: Easing.out(Easing.cubic),
      }),
    );

    const cancelCountUp = startCountUp(
      player.score,
      delay + 180,
      820,
      setDisplayScore,
    );

    let confettiTimer: ReturnType<typeof setTimeout> | undefined;

    if (rank === 1) {
      confettiTimer = setTimeout(() => {
        confettiProgress.value = withTiming(1, {
          duration: 900,
          easing: Easing.out(Easing.cubic),
        });
      }, delay + 760);
    }

    return () => {
      cancelCountUp();

      if (confettiTimer) {
        clearTimeout(confettiTimer);
      }
    };
  }, [confettiProgress, delay, entryProgress, player.score, rank]);

  const avatarStyle = useAnimatedStyle(() => {
    const scale =
      rank === 1 ? interpolate(entryProgress.value, [0, 1], [0.85, 1]) : 1;

    return {
      opacity: entryProgress.value,
      transform: [
        { translateY: interpolate(entryProgress.value, [0, 1], [22, 0]) },
        { scale },
      ],
    };
  });

  const cardStyle = useAnimatedStyle(() => {
    return {
      height: interpolate(entryProgress.value, [0, 1], [56, targetHeight]),
      opacity: entryProgress.value,
      transform: [
        { translateY: interpolate(entryProgress.value, [0, 1], [28, 0]) },
      ],
    };
  });

  const confettiLayerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(confettiProgress.value, [0, 0.12, 1], [0, 1, 1]),
  }));

  const cardBackgroundStyle =
    rank === 1
      ? styles.podiumFirst
      : rank === 2
        ? styles.podiumSecond
        : styles.podiumThird;

  return (
    <View style={styles.podiumColumn}>
      <View style={styles.podiumStack}>
        {rank === 1 ? (
          <Animated.View style={[styles.confettiLayer, confettiLayerStyle]}>
            {confettiPieces.map((piece) => (
              <ConfettiParticle
                key={`${player.name}-${piece.delay}`}
                angle={piece.angle}
                color={piece.color}
                distance={piece.distance}
                size={piece.size}
                progress={confettiProgress}
              />
            ))}
          </Animated.View>
        ) : null}

        <Animated.View style={[styles.podiumAvatarWrap, avatarStyle]}>
          {rank === 1 ? (
            <View style={styles.crownBadge}>
              <Ionicons name="trophy" size={14} color={colors.warning} />
            </View>
          ) : null}

          <Image
            source={{ uri: player.avatar }}
            accessibilityLabel={player.alt}
            style={[styles.podiumAvatar, rank === 1 && styles.firstAvatar]}
          />

          <View style={styles.rankBadge}>
            <Text style={styles.rankBadgeText}>{rank}</Text>
          </View>
        </Animated.View>
      </View>

      <Animated.View
        style={[styles.podiumCard, cardBackgroundStyle, cardStyle]}
      >
        <Text numberOfLines={1} style={styles.podiumName}>
          {player.name}
        </Text>
        <Text style={styles.podiumScore}>{displayScore.toLocaleString()}</Text>
      </Animated.View>
    </View>
  );
}

export default function RankingsScreen() {
  const screenEnter = useSharedValue(0);

  useEffect(() => {
    screenEnter.value = withTiming(1, {
      duration: 650,
      easing: Easing.out(Easing.cubic),
    });
  }, [screenEnter]);

  const sectionStyle = useAnimatedStyle(() => ({
    opacity: interpolate(screenEnter.value, [0, 1], [0, 1]),
    transform: [
      { translateY: interpolate(screenEnter.value, [0, 1], [14, 0]) },
    ],
  }));

  const listStyle = useAnimatedStyle(() => ({
    opacity: interpolate(screenEnter.value, [0, 1], [0, 1]),
    transform: [
      { translateY: interpolate(screenEnter.value, [0, 1], [20, 0]) },
    ],
  }));

  return (
    <TabScreen contentContainerStyle={styles.content}>
      <ScreenHeader
        title="QuizFlow"
        subtitle="Weekly leaderboard"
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

      <Animated.View style={[styles.podiumSection, sectionStyle]}>
        <View style={styles.podiumRow}>
          {podiumEntries.map((entry) => (
            <AnimatedPodiumEntry
              key={entry.player.name}
              player={entry.player}
              rank={entry.rank}
              targetHeight={entry.targetHeight}
              delay={entry.delay}
            />
          ))}
        </View>
      </Animated.View>

      <Animated.View style={[styles.searchSection, sectionStyle]}>
        <View style={styles.searchRow}>
          <View style={styles.searchField}>
            <Ionicons name="search" size={20} color={colors.muted} />
            <Text style={styles.searchPlaceholder}>Search players...</Text>
          </View>

          <Pressable style={styles.filterButton}>
            <Ionicons name="filter" size={20} color={colors.primary} />
          </Pressable>
        </View>
      </Animated.View>

      <Animated.View style={[styles.listSection, listStyle]}>
        {playerRows.map((player, index) => (
          <Animated.View
            key={player.name}
            style={[
              styles.listCardWrap,
              {
                transform: [
                  {
                    translateY: interpolate(
                      screenEnter.value,
                      [0, 1],
                      [16 + index * 2, 0],
                    ),
                  },
                ],
                opacity: interpolate(screenEnter.value, [0, 1], [0, 1]),
              },
            ]}
          >
            <Card style={styles.listCard} cardShadow={false}>
              <View style={styles.listRow}>
                <Text style={styles.position}>{player.position}</Text>
                <Image
                  source={{ uri: player.avatar }}
                  accessibilityLabel={player.alt}
                  style={styles.listAvatar}
                />

                <View style={styles.listTextBlock}>
                  <Text style={styles.playerName}>{player.name}</Text>
                  <Text style={styles.playerMeta}>{player.alt}</Text>
                </View>

                <Text style={styles.score}>
                  {player.score.toLocaleString()}
                </Text>
              </View>
            </Card>
          </Animated.View>
        ))}
      </Animated.View>
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.xl,
  },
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
  rankingsHeader: {
    gap: spacing.xs,
  },
  sectionTitle: {
    color: colors.regular,
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: -0.8,
  },
  podiumSection: {
    paddingTop: spacing.xs,
  },
  podiumRow: {
    alignItems: "flex-end",
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "space-between",
  },
  podiumColumn: {
    flex: 1,
    alignItems: "center",
  },
  podiumStack: {
    alignItems: "center",
    justifyContent: "flex-end",
    minHeight: 148,
    position: "relative",
    width: "100%",
  },
  confettiLayer: {
    position: "absolute",
    left: 0,
    right: 0,
    top: -28,
    bottom: 18,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 0,
  },
  confettiParticle: {
    position: "absolute",
    borderRadius: 999,
  },
  podiumAvatarWrap: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: -spacing.lg,
    position: "relative",
    zIndex: 2,
  },
  podiumAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 4,
    borderColor: colors.surface,
    backgroundColor: colors.border,
  },
  firstAvatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderColor: colors.primary,
    borderWidth: 4,
  },
  rankBadge: {
    position: "absolute",
    bottom: -10,
    alignItems: "center",
    justifyContent: "center",
    width: 28,
    height: 28,
    borderRadius: 999,
    backgroundColor: colors.primarySoft,
  },
  rankBadgeText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "900",
  },
  crownBadge: {
    position: "absolute",
    top: -20,
    zIndex: 2,
  },
  podiumCard: {
    width: "100%",
    alignItems: "center",
    justifyContent: "flex-end",
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingTop: 34,
    paddingBottom: spacing.lg,
    gap: spacing.xs,
    overflow: "hidden",
  },
  podiumFirst: {
    backgroundColor: colors.primarySoft,
  },
  podiumSecond: {
    backgroundColor: "#e9edff",
  },
  podiumThird: {
    backgroundColor: "#f1efff",
  },
  podiumName: {
    color: colors.regular,
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 1.1,
    textTransform: "uppercase",
  },
  podiumScore: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: "900",
  },
  searchSection: {
    gap: spacing.md,
  },
  searchRow: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
  },
  searchField: {
    flex: 1,
    minHeight: 56,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  searchPlaceholder: {
    color: colors.muted,
    fontSize: 16,
    fontWeight: "600",
  },
  filterButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primarySoft,
  },
  listSection: {
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  listCardWrap: {
    width: "100%",
  },
  listCard: {
    padding: spacing.lg,
    borderRadius: radii.xl,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  position: {
    width: 24,
    color: colors.muted,
    fontSize: 18,
    fontWeight: "900",
    textAlign: "center",
  },
  listAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.border,
  },
  listTextBlock: {
    flex: 1,
    gap: 2,
  },
  playerName: {
    color: colors.regular,
    fontSize: 16,
    fontWeight: "800",
  },
  playerMeta: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "600",
  },
  score: {
    color: colors.regular,
    fontSize: 18,
    fontWeight: "900",
  },
});
