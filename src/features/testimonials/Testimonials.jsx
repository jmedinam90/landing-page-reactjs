import { useState } from "react";
import Section from "shared/ui/section/Section";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "./data";
import TitleSection from "shared/ui/titleSection/TitleSection";

function Testimonials() {
  const [isShowingAll, setIsShowingAll] = useState(false); // controla grid o carrusel
  const [currentIndex, setCurrentIndex] = useState(0); // slide actual (carrusel)

  // Handlers de carrusel
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };
  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  // Toggle vista
  const toggleView = () => {
    setIsShowingAll((prev) => !prev);
    setCurrentIndex(0); // opcional: reset carrusel al volver
  };

  return (
    <Section id="testimonials" className="bg-sky-50">
      <TitleSection>Testimonios</TitleSection>

      {/* Vista condicional */}
      {isShowingAll ? (
        // VISTA GRID (todos los testimonios)
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} {...t} />
          ))}
        </div>
      ) : (
        // VISTA CARRUSEL (uno visible a la vez)
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
              width: `${testimonials.length * (100 / testimonials.length)}%`,
            }}
          >
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="w-full flex-shrink-0 px-4 sm:px-6 lg:px-8"
                style={{ width: "100%" }}
              >
                <TestimonialCard {...t} />
              </div>
            ))}
          </div>

          {/* Controles carrusel */}
          <button
            onClick={prevSlide}
            aria-label="Anterior testimonio"
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 hover:bg-white shadow rounded-full p-2"
          >
            ◀
          </button>
          <button
            onClick={nextSlide}
            aria-label="Siguiente testimonio"
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 hover:bg-white shadow rounded-full p-2"
          >
            ▶
          </button>
        </div>
      )}

      {/* Botón Ver todos / Volver */}
      <div className="text-center mt-6">
        <button
          onClick={toggleView}
          aria-pressed={isShowingAll}
          className="bg-brand text-white px-btn-x py-btn-y rounded-btn hover:bg-brand-700 focus:ring-2 focus:ring-brand-700"
        >
          {isShowingAll ? "Volver al carrusel" : "Ver todos"}
        </button>
      </div>
    </Section>
  );
}

export default Testimonials;
