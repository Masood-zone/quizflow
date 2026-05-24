import { PlaceholderScreen } from "@/components/PlaceholderScreen";

export default function QuestionBreakdownScreen() {
  return (
    <PlaceholderScreen
      eyebrow="Review"
      title="Question Breakdown"
      description="This route will compare user answers, correct answers, and per-question summaries."
      sections={[
        {
          title: "Purpose",
          body: "Turn the results breakdown reference into structured cards and bar comparisons.",
        },
        {
          title: "Output",
          body: "The screen should work well as a post-quiz review page and a shareable summary.",
        },
      ]}
      actions={[
        { label: "View Results", href: "/results" },
        { label: "Back to Quiz", href: "/quiz", variant: "secondary" },
      ]}
    />
  );
}