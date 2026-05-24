import { PlaceholderScreen } from "@/components/PlaceholderScreen";

export default function LoginScreen() {
  return (
    <PlaceholderScreen
      eyebrow="Auth"
      title="Login or Register"
      description="This route will hold the quiz app sign-in and registration UI."
      sections={[
        {
          title: "Purpose",
          body: "Match the login/register design reference and keep the CTA flow simple.",
        },
        {
          title: "Inputs",
          body: "Email, password, social login, and policy links can be layered in after the scaffold.",
        },
      ]}
      actions={[
        { label: "Back Home", href: "/", variant: "secondary" },
        { label: "Create Game", href: "/create-game" },
      ]}
    />
  );
}