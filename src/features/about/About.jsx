import Section from "shared/ui/section/Section";
import IconCard from "./IconCard";
import TitleSection from "shared/ui/titleSection/TitleSection";

function About() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <TitleSection>Acerca de</TitleSection>

          <p className="mt-3 text-base lg:text-lg text-slate-700 leading-relaxed">
            React es una biblioteca de JavaScript para crear interfaces de
            usuario. Su arquitectura basada en componentes facilita el reuso y
            el mantenimiento.
          </p>

          <p className="mt-3 text-base lg:text-lg text-slate-700 leading-relaxed">
            Ofrece buen rendimiento y una gran comunidad. Perfecto para
            construir productos modernos y escalables.
          </p>
        </div>

        <div>
          <IconCard
            icon="💡"
            title="Idea clave"
            text="Componentes reutilizables + estado predecible = desarrollo más rápido y mantenible."
          />
        </div>
      </div>
    </Section>
  );
}

export default About;
