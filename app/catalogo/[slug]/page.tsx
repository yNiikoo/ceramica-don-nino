import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { categories } from "../../../lib/catalog";
import { slugify } from "../../../lib/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) return { title: "Categoría" };
  return {
    title: category.title,
    description: category.longDescription,
    openGraph: {
      title: category.title + " | CERAMICA DON NINO",
      description: category.longDescription,
      images: [category.image]
    }
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  return (
    <main className="min-h-screen bg-[#fbfbfa] text-charcoal">
      <section className="relative min-h-[68vh] overflow-hidden bg-charcoal text-white">
        <img src={category.image} alt={category.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/42 to-black/20" />
        <div className="relative mx-auto flex min-h-[68vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-28 lg:px-8">
          <Link href="/catalogo" className="mb-10 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"><ArrowLeft className="h-4 w-4" /> Catálogo</Link>
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-gold">{category.accent}</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-semibold leading-none md:text-7xl">{category.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">{category.longDescription}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold">Selección destacada</h2>
            <p className="mt-4 leading-7 text-charcoal/62">Consultá disponibilidad, medidas y combinaciones recomendadas para tu ambiente.</p>
            <a href="https://wa.me/541166437026" target="_blank" className="mt-8 inline-flex items-center gap-3 rounded-full bg-charcoal px-6 py-4 text-sm font-semibold text-white transition hover:bg-gold">Consultar por WhatsApp <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {category.products.map((product) => (
              <Link key={product} href={"/productos/" + slugify(product)} className="rounded-lg border border-charcoal/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-premium">
                <Check className="mb-8 h-6 w-6 text-gold" />
                <h3 className="font-display text-2xl font-semibold">{product}</h3>
                <p className="mt-4 text-sm leading-6 text-charcoal/58">Producto asesorado por categoría, uso, estilo y presupuesto.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
