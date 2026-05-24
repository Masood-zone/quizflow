import { useWindowDimensions, View, Text, StyleSheet } from "react-native";

import { lobbyHost, lobbyPlayerCount, lobbyPlayers } from "@/lib/data";
import { colors, spacing } from "@/styles/global";

import { PlayerTile } from "./PlayerTile";

const LOBBY_COLORS = {
  onSurface: "#282b51",
  primary: "#0050d4",
};

type PlayersGridProps = {
  current?: number;
  max?: number;
};

export function PlayersGrid({
  current = lobbyPlayerCount.current,
  max = lobbyPlayerCount.max,
}: PlayersGridProps) {
  const { width } = useWindowDimensions();
  const containerWidth = width - spacing.xl * 2;
  const columnGap = spacing.md;
  const rowGap = spacing.md;
  const smallTileSize = (containerWidth - columnGap * 3) / 4;
  const hostTileSize = smallTileSize * 2 + columnGap;

  const topPlayers = lobbyPlayers.slice(0, 2);
  const middlePlayers = lobbyPlayers.slice(2, 6);
  const lowerPlayerRows = [] as (typeof middlePlayers)[];

  for (let index = 0; index < middlePlayers.length; index += 2) {
    lowerPlayerRows.push(middlePlayers.slice(index, index + 2));
  }

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Players</Text>
        <Text style={styles.count}>{`${current}/${max}`}</Text>
      </View>

      <View style={[styles.grid, { gap: rowGap }]}>
        <View style={[styles.hostRow, { columnGap }]}>
          <PlayerTile
            variant="host"
            size={hostTileSize}
            name={lobbyHost.name}
            image={lobbyHost.image}
            alt={lobbyHost.alt}
          />

          <View
            style={[styles.rightColumn, { width: hostTileSize, gap: rowGap }]}
          >
            <View style={[styles.row, { columnGap }]}>
              {topPlayers.map((player) => (
                <PlayerTile
                  key={player.name}
                  variant="player"
                  size={smallTileSize}
                  name={player.name}
                  image={player.image}
                  alt={player.alt}
                />
              ))}
            </View>

            {lowerPlayerRows.map((playerRow, rowIndex) => (
              <View key={rowIndex} style={[styles.row, { columnGap }]}>
                {playerRow.map((player) => (
                  <PlayerTile
                    key={player.name}
                    variant="player"
                    size={smallTileSize}
                    name={player.name}
                    image={player.image}
                    alt={player.alt}
                  />
                ))}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.addRow}>
          <PlayerTile variant="add" size={smallTileSize} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.md,
  },
  headerRow: {
    alignItems: "flex-end",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  title: {
    color: LOBBY_COLORS.onSurface,
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.4,
  },
  count: {
    color: LOBBY_COLORS.primary,
    fontSize: 18,
    fontWeight: "700",
  },
  grid: {
    flexDirection: "column",
  },
  hostRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  rightColumn: {
    flexDirection: "column",
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  addRow: {
    alignSelf: "flex-start",
  },
});
