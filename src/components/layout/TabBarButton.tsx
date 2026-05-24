import { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { usePathname } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts, radii, spacing } from "@/styles/global";

type TabBarButtonProps = BottomTabBarButtonProps & {
  label: string;
  routeName: string;
};

export function TabBarButton({
  children,
  label,
  onPress,
  onLongPress,
  routeName,
  style,
}: TabBarButtonProps) {
  const pathname = usePathname();
  const focused =
    routeName === "/"
      ? pathname === "/"
      : pathname === routeName || pathname.startsWith(`${routeName}/`);

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.base,
        focused && styles.focused,
        pressed && styles.pressed,
        style,
      ]}
    >
      <View style={styles.content}>{children}</View>
      <Text
        style={[
          styles.label,
          focused ? styles.labelFocused : styles.labelInactive,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
    marginHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  focused: {
    // backgroundColor: colors.primarySoft,
  },
  pressed: {
    opacity: 0.82,
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    marginTop: 2,
    fontFamily: fonts.bold,
    fontSize: 12,
    letterSpacing: 0.6,
    textAlign: "center",
  },
  labelFocused: {
    color: colors.primary,
  },
  labelInactive: {
    color: colors.muted,
  },
});
