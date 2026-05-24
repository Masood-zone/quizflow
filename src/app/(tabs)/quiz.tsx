import { ScreenFrame } from "@/components/layout/ScreenFrame";
import { PlaceholderScreen } from "@/components/PlaceholderScreen";
import { colors, globalStyles, spacing } from "@/styles/global";
import { Text, View } from "react-native";

export default function QuizScreen() {
  return (
    <ScreenFrame
      contentContainerStyle={{
        gap: spacing.md,
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xl,
      }}
    >
      <View style={{ gap: spacing.sm }}>
        <Text style={globalStyles.eyebrow}>Quiz</Text>
        <Text
          style={[
            globalStyles.title,
            {
              fontSize: 28,
            },
          ]}
        >
          Active Question
        </Text>
        <Text style={[globalStyles.subtitle, { color: colors.muted }]}>
          Question prompt, answers, timer, and helper actions belong on this
          screen.
        </Text>
      </View>
    </ScreenFrame>
  );
}
