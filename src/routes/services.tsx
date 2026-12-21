import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Services", description: "Stub page for services.", path: "/services" });

export default function ServicesPage() {
  return <h1>Services</h1>;
}
