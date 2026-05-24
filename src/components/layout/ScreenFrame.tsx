import { ReactNode } from "react";
import {
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { globalStyles, spacing } from "@/styles/global";

type ScreenFrameProps = {
  children: ReactNode;
  scrollable?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  bottomInset?: number;
  safeAreaEdges?: readonly ["top", "left", "right"];
};

export function ScreenFrame({
  children,
  scrollable = true,
  contentContainerStyle,
  style,
  bottomInset = 0,
  safeAreaEdges = ["top", "left", "right"],
}: ScreenFrameProps) {
  if (scrollable) {
    return (
      <SafeAreaView
        style={[globalStyles.safeArea, style]}
        edges={safeAreaEdges}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: bottomInset },
            contentContainerStyle,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[globalStyles.safeArea, { paddingBottom: bottomInset }, style]}
      edges={safeAreaEdges}
    >
      <View style={styles.fill}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  scrollContent: {
    gap: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
});
