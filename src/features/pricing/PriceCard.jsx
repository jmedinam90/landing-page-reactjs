import Card from "shared/ui/card/Card";
import Heading from "shared/ui/heading/Heading";
import Text from "shared/ui/text/Text";
import Button from "shared/ui/button/Button";
import src from "assets/img/card.png";

function PriceCard({
  title,
  price, // número, ej. 99
  // imageSrc, // string, ruta de imagen de momento fija en el objeto
  imageAlt = "", // alt corto; si es decorativa, deja ""
  description,
  features = [], // array de strings
  ctaHref = "#",
}) {
  return (
    <Card className="flex flex-col">
      <img
        src={src}
        alt={imageAlt}
        className="w-full h-28 object-cover rounded-lg bg-gray-100"
      />
      <Heading level={2} className="mb-2">
        {title}
      </Heading>
      <p className="mt-1 text-2xl font-bold text-slate-900">
        ${Number(price).toFixed(2)}
      </p>
      {description ? <Text size="sm">{description}</Text> : null}
      <div className="mt-3">
        {features.length > 0 ? (
          <ul className="text-sm text-slate-700 space-y-1">
            {features.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
        ) : (
          ""
        )}
      </div>
      <div className="mt-4 sm:mt-6 md:mt-8 lg:mt-auto">
        <Button href={ctaHref}>Comprar</Button>
      </div>
    </Card>
  );
}

export default PriceCard;
