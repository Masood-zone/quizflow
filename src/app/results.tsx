import { PlaceholderScreen } from "@/components/PlaceholderScreen";

export default function ResultsScreen() {
  return (
    <PlaceholderScreen
      eyebrow="Summary"
      title="Session Results"
      description="This route will present score totals, accuracy, rank changes, and next-step actions."
      sections={[
        {
          title: "Purpose",
          body: "Match the results summary design and keep the metrics easy to scan.",
        },
        {
          title: "Follow-up",
          body: "Use this as the bridge between the live quiz and the leaderboard or winners view.",
        },
      ]}
      actions={[
        { label: "View Winners", href: "/winners" },
        { label: "Back to Lobby", href: "/lobby", variant: "secondary" },
      ]}
    />
  );
}