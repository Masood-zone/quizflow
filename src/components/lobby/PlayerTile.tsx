import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, View } from "react-native";

import { colors } from "@/styles/global";

type PlayerTileProps = {
  name?: string;
  image?: string;
  alt?: string;
  size: number;
  variant: "host" | "player" | "add";
};

const LOBBY_COLORS = {
  background: "#f8f5ff",
  surfaceLowest: "#ffffff",
  surfaceLow: "#f1efff",
  primary: "#0050d4",
  onSurface: "#282b51",
  onSurfaceVariant: "#555881",
  outlineVariant: "#a7aad7",
};

export function PlayerTile({
  name,
  image,
  alt,
  size,
  variant,
}: PlayerTileProps) {
  if (variant === "add") {
    return (
      <View
        style={[
          styles.tile,
          styles.addTile,
          {
            width: size,
            height: size,
          },
        ]}
      >
        <Ionicons name="add" size={34} color={LOBBY_COLORS.outlineVariant} />
      </View>
    );
  }

  const isHost = variant === "host";
  const avatarSize = isHost ? 80 : 40;
  const nameStyle = isHost ? styles.hostName : styles.playerName;

  return (
    <View
      style={[
        styles.tile,
        isHost ? styles.hostTile : styles.playerTile,
        {
          width: size,
          height: size,
        },
      ]}
    >
      {isHost ? (
        <View style={styles.hostBadge}>
          <Ionicons name="star" size={14} color={LOBBY_COLORS.surfaceLowest} />
        </View>
      ) : null}
      <Image
        source={{ uri: image ?? "" }}
        accessibilityLabel={alt ?? name}
        style={[
          styles.avatar,
          {
            width: avatarSize,
            height: avatarSize,
            marginBottom: isHost ? 12 : 4,
          },
        ]}
      />
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[styles.name, nameStyle]}
      >
        {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    alignItems: "center",
    overflow: "hidden",
  },
  hostTile: {
    backgroundColor: LOBBY_COLORS.surfaceLowest,
    borderColor: LOBBY_COLORS.primary,
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    justifyContent: "center",
    position: "relative",
  },
  playerTile: {
    backgroundColor: LOBBY_COLORS.surfaceLow,
    borderRadius: 16,
    justifyContent: "flex-start",
    paddingHorizontal: 8,
    paddingTop: 10,
    paddingBottom: 8,
  },
  addTile: {
    backgroundColor: LOBBY_COLORS.surfaceLow,
    borderColor: "rgba(167, 170, 215, 0.3)",
    borderRadius: 16,
    borderStyle: "dashed",
    borderWidth: 2,
    justifyContent: "center",
  },
  avatar: {
    borderRadius: 999,
    backgroundColor: colors.border,
  },
  name: {
    color: LOBBY_COLORS.onSurfaceVariant,
    textAlign: "center",
    width: "100%",
  },
  hostName: {
    color: LOBBY_COLORS.onSurface,
    fontSize: 18,
    fontWeight: "700",
  },
  playerName: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.1,
  },
  hostBadge: {
    alignItems: "center",
    backgroundColor: LOBBY_COLORS.primary,
    borderRadius: 999,
    height: 28,
    justifyContent: "center",
    position: "absolute",
    right: 12,
    top: 12,
    width: 28,
    zIndex: 1,
  },
});
