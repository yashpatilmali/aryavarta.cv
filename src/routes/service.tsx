import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Service", description: "Stub page for service.", path: "/service" });

export default function ServicePage() {
  return <h1>Service</h1>;
}
