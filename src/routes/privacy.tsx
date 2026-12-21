import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Privacy", description: "Stub page for privacy.", path: "/privacy" });

export default function PrivacyPage() {
  return <h1>Privacy</h1>;
}
