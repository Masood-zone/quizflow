import { ReactNode } from "react";
import { StyleSheet, Text, TextStyle, View } from "react-native";

import { globalStyles } from "@/styles/global";

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  titleStyle?: TextStyle;
};

export function ScreenHeader({
  title,
  subtitle,
  leftSlot,
  rightSlot,
  titleStyle,
}: ScreenHeaderProps) {
  return (
    <View style={globalStyles.header}>
      <View style={globalStyles.headerGroup}>
        {leftSlot ? <View style={styles.slot}>{leftSlot}</View> : null}
        <View style={styles.textBlock}>
          <Text style={[globalStyles.headerTitle, titleStyle]}>{title}</Text>
          {subtitle ? (
            <Text style={globalStyles.headerSubtitle}>{subtitle}</Text>
          ) : null}
        </View>
      </View>
      {rightSlot ? <View style={styles.slot}>{rightSlot}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  textBlock: {
    flex: 1,
    gap: 2,
  },
  slot: {
    alignItems: "center",
    justifyContent: "center",
  },
});
