import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenFrame } from "@/components/layout/ScreenFrame";
import { spacing } from "@/styles/global";

type TabScreenProps = {
  children: ReactNode;
  scrollable?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
};

export function TabScreen({
  children,
  scrollable = true,
  contentContainerStyle,
  style,
}: TabScreenProps) {
  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();
  const bottomInset = tabBarHeight + insets.bottom + spacing.xl;
  return (
    <ScreenFrame
      scrollable={scrollable}
      contentContainerStyle={contentContainerStyle}
      style={style}
      bottomInset={bottomInset}
    >
      {children}
    </ScreenFrame>
  );
}
