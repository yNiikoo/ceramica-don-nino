export type Category = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  accent: string;
  products: string[];
};

export const categories: Category[] = [
  {
    slug: "ceramicos",
    title: "Cerámicos",
    description: "Piezas versátiles para pisos, paredes, baños y cocinas con terminaciones actuales.",
    longDescription: "Cerámicos seleccionados para obras familiares, renovaciones y proyectos profesionales que buscan durabilidad, fácil mantenimiento y una estética limpia.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=82",
    accent: "Tonos piedra, cemento y mármol",
    products: ["Cerámico satinado 45x45", "Cerámico subway blanco", "Cerámico símil piedra", "Cerámico rectificado para cocina"]
  },
  {
    slug: "porcelanatos",
    title: "Porcelanatos",
    description: "Grandes formatos, acabados pulidos y superficies premium para interiores exigentes.",
    longDescription: "Porcelanatos de alto tránsito, símil mármol, madera y cemento para lograr ambientes amplios, luminosos y con presencia arquitectónica.",
    image: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=82",
    accent: "Pulidos, mate y alto tránsito",
    products: ["Porcelanato calacatta 60x120", "Porcelanato símil madera", "Porcelanato cementicio", "Porcelanato negro pulido"]
  },
  {
    slug: "griferias",
    title: "Griferías",
    description: "Diseños cromados, negros y de líneas minimalistas para baño, cocina y lavadero.",
    longDescription: "Griferías de primeras marcas con cierre cerámico, excelente terminación y soluciones para instalaciones nuevas o reformas.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=82",
    accent: "Monocomando, ducha y cocina",
    products: ["Monocomando de lavatorio", "Columna de ducha", "Grifería de cocina flexible", "Set ducha embutida"]
  },
  {
    slug: "sanitarios",
    title: "Sanitarios",
    description: "Inodoros, bidets, vanitories y bachas con diseño sobrio y excelente rendimiento.",
    longDescription: "Soluciones sanitarias para baños completos, toilettes y proyectos de obra con foco en confort, limpieza visual y disponibilidad.",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=82",
    accent: "Baños completos listos para obra",
    products: ["Juego sanitario largo", "Bacha de apoyar", "Vanitory suspendido", "Depósito dual"]
  },
  {
    slug: "revestimientos",
    title: "Revestimientos",
    description: "Texturas, relieves y placas decorativas para sumar carácter a cada ambiente.",
    longDescription: "Revestimientos para baños, cocinas, fachadas interiores y paredes protagonistas con texturas premium y combinaciones asesoradas.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=82",
    accent: "Texturados, listones y piezas deco",
    products: ["Revestimiento 3D", "Listón símil madera", "Mosaico veneciano", "Placa decorativa cemento"]
  },
  {
    slug: "accesorios-para-bano",
    title: "Accesorios para baño",
    description: "Detalles funcionales que elevan la experiencia diaria y ordenan el espacio.",
    longDescription: "Accesorios cromados, negros y satinados para completar baños con coherencia estética y uso práctico.",
    image: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1400&q=82",
    accent: "Terminaciones cromo, negro y acero",
    products: ["Set portarrollo y toallero", "Espejo de baño", "Mampara fija", "Kit de accesorios"]
  },
  {
    slug: "materiales-de-construccion",
    title: "Materiales de construcción",
    description: "Adhesivos, pastinas, perfiles y complementos para avanzar con seguridad en obra.",
    longDescription: "Materiales esenciales para colocación y terminación, con asesoramiento para elegir el producto adecuado según superficie, tránsito y ambiente.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=82",
    accent: "Todo para instalar y terminar",
    products: ["Pegamento porcelanato", "Pastina premium", "Perfil aluminio", "Niveladores de porcelanato"]
  }
];

export const reviews = [
  {
    quote: "Muy buena calidad, buena atención y buenos precios.",
    author: "Cliente de Google",
    project: "Compra para baño completo"
  },
  {
    quote: "Me atendieron con paciencia. Me ayudan.",
    author: "Cliente de Google",
    project: "Asesoramiento en sucursal"
  },
  {
    quote: "Buena atención y cordialidad, productos recomendables.",
    author: "Cliente de Google",
    project: "Materiales para reforma"
  }
];

export const gallery = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=82"
];
