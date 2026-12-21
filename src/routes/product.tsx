import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Product", description: "Stub page for product.", path: "/product" });

export default function ProductPage() {
  return <h1>Product</h1>;
}
