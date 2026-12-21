import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Careers", description: "Stub page for careers.", path: "/careers" });

export default function CareersPage() {
  return <h1>Careers</h1>;
}
