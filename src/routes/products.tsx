import { seo } from "~/lib/seo";

export const meta = () => seo({ title: "Products", description: "Stub page for products.", path: "/products" });

export default function ProductsPage() {
  return <h1>Products</h1>;
}
