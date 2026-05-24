import { PlaceholderScreen } from "@/components/PlaceholderScreen";

export default function CreateGameScreen() {
  return (
    <PlaceholderScreen
      eyebrow="Host"
      title="Create Game"
      description="The game creation flow will combine host details, settings, and quick question building."
      sections={[
        {
          title: "Purpose",
          body: "Recreate the create-game reference screen as a structured form with a strong primary action.",
        },
        {
          title: "Blocks",
          body: "Host name, game settings, quick builder, and submit actions should become reusable components.",
        },
      ]}
      actions={[
        { label: "Back Home", href: "/", variant: "secondary" },
        { label: "Open Lobby", href: "/lobby" },
      ]}
    />
  );
}