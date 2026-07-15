import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Phone } from "lucide-react";
import { products } from "../../../lib/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Producto" };
  return {
    title: product.name,
    description: "Consultá por " + product.name + " en CERAMICA DON NINO. Stock, asesoramiento y retiro en sucursal."
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <main className="min-h-screen bg-[#fbfbfa] text-charcoal">
      <section className="grid min-h-screen lg:grid-cols-2">
        <div className="relative min-h-[58vh] bg-charcoal lg:min-h-screen">
          <img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/76 to-black/10" />
          <Link href={"/catalogo/" + product.categorySlug} className="absolute left-5 top-8 inline-flex items-center gap-2 rounded-full border border-white/18 bg-black/20 px-4 py-2 text-sm text-white backdrop-blur-xl lg:left-10"><ArrowLeft className="h-4 w-4" /> Volver</Link>
        </div>
        <div className="flex items-center px-5 py-16 lg:px-16">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[.22em] text-gold">{product.categoryTitle}</p>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-none md:text-7xl">{product.name}</h1>
            <p className="mt-7 text-lg leading-8 text-charcoal/64">{product.description}</p>
            <div className="mt-10 grid gap-3">
              {["Asesoramiento profesional", "Consultar stock y medidas", "Retiro en sucursal", "Presupuesto por WhatsApp"].map((item) => (
                <p key={item} className="flex items-center gap-3 rounded-lg border border-charcoal/10 bg-white p-4"><Check className="h-5 w-5 text-gold" /> {item}</p>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="https://wa.me/541166437026" target="_blank" className="inline-flex items-center justify-center gap-3 rounded-full bg-charcoal px-6 py-4 text-sm font-semibold text-white transition hover:bg-gold">Solicitar presupuesto</a>
              <a href="tel:+541166437026" className="inline-flex items-center justify-center gap-3 rounded-full border border-charcoal/12 px-6 py-4 text-sm font-semibold text-charcoal transition hover:border-gold"><Phone className="h-4 w-4" /> Llamar</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
