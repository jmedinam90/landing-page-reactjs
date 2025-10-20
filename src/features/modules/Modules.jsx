import { useEffect, useState } from "react";
import Section from "shared/ui/section/Section";
import TitleSection from "shared/ui/titleSection/TitleSection";
import ModulCard from "./ModulCard";
import { modules } from "shared/config/constants";

function splitArray(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
function Modules() {
  const [isShowingAll, setIsShowingAll] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(2); // Reconoce el tamaño de la pantalla para definir el numero de Items a mostrar en el carrucel
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerSlide(1); // mobile
      } else {
        setItemsPerSlide(2); // desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const groupedModules = splitArray(modules, itemsPerSlide);
  const nextSlide = () => {
    console.log("nextSlide");
    setCurrentIndex((prev) => (prev + 1) % groupedModules.length);
  };
  const prevSlide = () => {
    console.log("prevSlide");
    setCurrentIndex(
      (prev) => (prev - 1 + groupedModules.length) % groupedModules.length
    );
  };
  const toggleView = () => {
    setIsShowingAll((s) => !s);
    setCurrentIndex(0);
  };

  return (
    <Section id="modules">
      <TitleSection>Modulos</TitleSection>
      {isShowingAll ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
          {modules.map((m) => (
            <ModulCard key={m.id} {...m} />
          ))}
        </div>
      ) : (
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
              width: "100%",
            }}
          >
            {groupedModules.map((gm, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 flex justify-center gap-4 px-4"
                style={{ width: "100%" }}
              >
                {gm.map((g) => (
                  <ModulCard key={g.id} {...g} />
                ))}
              </div>
            ))}
          </div>
          {/* Botones carrusel */}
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
      <div className="relative z-10 text-center mt-6">
        <button
          onClick={toggleView}
          aria-pressed={isShowingAll}
          className="bg-brand text-white px-btn-x py-btn-y rounded-btn hover:bg-brand-700 focus:ring-2 focus:ring-brand-700"
        >
          {isShowingAll ? "Ocultar" : "Ver todo"}
        </button>
      </div>
    </Section>
  );
}
export default Modules;
