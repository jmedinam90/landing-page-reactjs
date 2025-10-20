export const plans = [
  {
    id: "basic",
    title: "Básico",
    price: 50,
    //   imageSrc: "/assets/img/card.png", // usa tu imagen; si no, deja un placeholder
    imageAlt: "Imagen del plan Básico",
    description: "Ideal para comenzar.",
    features: ["1 proyecto", "Soporte por email"],
    //   features: [],
    ctaHref: "#comprar-basico",
  },
  {
    id: "standard",
    title: "Standard",
    price: 100,
    //   imageSrc: "/assets/img/card.png",
    imageAlt: "Imagen del plan Standard",
    description: "El equilibrio perfecto.",
    features: ["3 proyectos", "Soporte prioritario", "Actualizaciones"],
    ctaHref: "#comprar-standard",
  },
  {
    id: "premium",
    title: "Premium",
    price: 200,
    //   imageSrc: "/assets/img/card.png",
    imageAlt: "Imagen del plan Premium",
    description: "Para equipos y escalado.",
    features: ["Proyectos ilimitados", "Soporte 24/7", "Recursos exclusivos"],
    ctaHref: "#comprar-premium",
  },
];
