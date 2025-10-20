import Section from "shared/ui/section/Section";
import PriceCard from "./PriceCard";
import { plans } from "./data";
import TitleSection from "shared/ui/titleSection/TitleSection";

function Pricing() {
  return (
    <Section id="prices">
      <TitleSection>Precios</TitleSection>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-6">
        {plans.map((p) => (
          <PriceCard key={p.id} {...p} />
        ))}
      </div>
    </Section>
  );
}

export default Pricing;
