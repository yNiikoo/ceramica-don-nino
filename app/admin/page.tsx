import type { Metadata } from "next";
import { Boxes, ImagePlus, ListChecks, MessageSquareText, ShieldCheck, type LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Panel administrativo",
  description: "Estructura preparada para gestionar catálogo, proyectos, reseñas y consultas."
};

const modules: Array<[LucideIcon, string, string]> = [
  [Boxes, "Catálogo", "Alta y edición de categorías, productos, medidas y disponibilidad."],
  [ImagePlus, "Galería", "Carga de proyectos, fotos de showroom y ambientes terminados."],
  [MessageSquareText, "Consultas", "Seguimiento de solicitudes de presupuesto recibidas desde la web."],
  [ListChecks, "Reseñas", "Curaduría de reseñas destacadas y badges de confianza."],
  [ShieldCheck, "SEO", "Metadatos, sitemap, schema local business y performance."]
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#fbfbfa] px-5 py-16 text-charcoal lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[.22em] text-gold">Estructura lista</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl font-semibold leading-none md:text-7xl">Panel administrativo preparado para conectar a datos reales.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/62">Esta pantalla deja planteados los módulos del backoffice para una próxima etapa con autenticación, base de datos y gestión de contenido.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map(([Icon, title, text]) => (
            <section key={title} className="rounded-lg border border-charcoal/10 bg-white p-6 shadow-sm">
              <Icon className="mb-8 h-7 w-7 text-gold" />
              <h2 className="font-display text-2xl font-semibold">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-charcoal/60">{text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
