import { PlaceholderScreen } from "@/components/PlaceholderScreen";

export default function WinnersScreen() {
  return (
    <PlaceholderScreen
      eyebrow="Finale"
      title="Winners Podium"
      description="This screen will showcase the final ranking and celebratory podium composition."
      sections={[
        {
          title: "Purpose",
          body: "Translate the podium and champion reference into a reusable finishing screen.",
        },
        {
          title: "Polish",
          body: "Add trophy styling, rank cards, and restart actions after the base layout is in place.",
        },
      ]}
      actions={[
        { label: "Play Again", href: "/create-game" },
        { label: "View Rankings", href: "/rankings", variant: "secondary" },
      ]}
    />
  );
}