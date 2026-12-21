import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Contact", description: "Stub page for contact.", path: "/contact" });

export default function ContactPage() {
  return <h1>Contact</h1>;
}
