import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Home", description: "Stub page for home.", path: "/home" });

export default function HomePage() {
  return <h1>Home</h1>;
}
