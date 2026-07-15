import type { Metadata } from "next";
import CatalogBrowser from "../../components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Catálogo de cerámicos, porcelanatos, griferías, sanitarios, revestimientos y materiales de construcción."
};

export default function CatalogPage() {
  return <CatalogBrowser />;
}
