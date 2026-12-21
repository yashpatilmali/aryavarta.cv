import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "NotFound", description: "Stub page for not-found.", path: "/not-found" });

export default function NotFoundPage() {
  return <h1>NotFound</h1>;
}
