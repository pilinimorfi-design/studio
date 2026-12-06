import { createLazyFileRoute } from "@tanstack/react-router";

import { ProductManagementForm } from "@/components/ProductManagementForm";

export const Route = createLazyFileRoute("/ProductsPM/products")({
  component: ProductManagementPage,
});

function ProductManagementPage() {
  return <ProductManagementForm />;
}
