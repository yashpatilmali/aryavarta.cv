import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "About", description: "Stub page for about.", path: "/about" });

export default function AboutPage() {
  return <h1>About</h1>;
}
