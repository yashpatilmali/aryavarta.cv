import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Industries", description: "Stub page for industries.", path: "/industries" });

export default function IndustriesPage() {
  return <h1>Industries</h1>;
}
