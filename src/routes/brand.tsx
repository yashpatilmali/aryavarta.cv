import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Brand", description: "Stub page for brand.", path: "/brand" });

export default function BrandPage() {
  return <h1>Brand</h1>;
}
