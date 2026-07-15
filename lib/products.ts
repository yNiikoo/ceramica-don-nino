import { categories } from "./catalog";

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const products = categories.flatMap((category) =>
  category.products.map((name) => ({
    slug: slugify(name),
    name,
    categorySlug: category.slug,
    categoryTitle: category.title,
    image: category.image,
    description: category.longDescription
  }))
);
