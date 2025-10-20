import Section from "shared/ui/section/Section";
import Heading from "shared/ui/heading/Heading";
import Text from "shared/ui/text/Text";
import Button from "shared/ui/button/Button";
import src from "assets/img/image.png";

function Hero() {
  return (
    <Section id="home" className="bg-white" spacing="py-section-lg">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div>
          <Heading level={1}>Introducción del Producto</Heading>

          <div className="mt-4">
            <Text size="md" className="lg:text-lg">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur
              voluptates itaque assumenda sint laboriosam
            </Text>
          </div>
          <div className="mt-6">
            <Button href="#prices">Comenzar</Button>
          </div>
        </div>

        <div>
          <img
            src={src}
            alt="Ilustración de React JS"
            className="w-full h-auto rounded-card shadow-card"
          />
        </div>
      </div>
    </Section>
  );
}

export default Hero;
