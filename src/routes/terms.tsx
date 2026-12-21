import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Terms", description: "Stub page for terms.", path: "/terms" });

export default function TermsPage() {
  return <h1>Terms</h1>;
}
