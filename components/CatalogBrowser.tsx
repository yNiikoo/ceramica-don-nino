"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { categories } from "../lib/catalog";
import { products, slugify } from "../lib/products";

export default function CatalogBrowser() {
  const [query, setQuery] = useState("");
  const visibleProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return products;
    return products.filter((product) => {
      return product.name.toLowerCase().includes(normalized) || product.categoryTitle.toLowerCase().includes(normalized);
    });
  }, [query]);

  return (
    <main className="min-h-screen bg-[#fbfbfa] text-charcoal">
      <section className="dark-gradient px-5 py-28 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="text-sm text-white/62 transition hover:text-white">Volver al inicio</Link>
          <h1 className="mt-8 max-w-4xl font-display text-5xl font-semibold leading-none md:text-7xl">Catálogo de productos CERAMICA DON NINO</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/64">Explorá categorías, productos destacados y soluciones para baños, cocinas, pisos y obra.</p>
          <label className="mt-10 flex max-w-xl items-center gap-3 rounded-full border border-white/16 bg-white/10 px-5 py-4 backdrop-blur-xl">
            <Search className="h-5 w-5 text-gold" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar porcelanato, grifería, sanitario..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/42" />
          </label>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <h2 className="font-display text-3xl font-semibold">Categorías</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.slug} href={"/catalogo/" + category.slug} className="group overflow-hidden rounded-lg bg-white shadow-premium">
              <img src={category.image} alt={category.title} className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="p-6">
                <p className="text-sm font-semibold text-gold">{category.accent}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold">{category.title}</h3>
                <p className="mt-3 text-sm leading-6 text-charcoal/62">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <h2 className="font-display text-3xl font-semibold">Productos destacados</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <Link key={product.slug} href={"/productos/" + slugify(product.name)} className="group rounded-lg border border-charcoal/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-premium">
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-gold">{product.categoryTitle}</p>
              <h3 className="mt-4 font-display text-xl font-semibold">{product.name}</h3>
              <p className="mt-4 text-sm leading-6 text-charcoal/58">Stock y asesoramiento en sucursal.</p>
              <ArrowRight className="mt-6 h-5 w-5 text-gold transition group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
