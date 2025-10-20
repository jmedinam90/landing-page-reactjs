import TitleSection from "shared/ui/titleSection/TitleSection";
import { useState, useRef, useEffect } from "react";
import Card from "shared/ui/card/Card";

function ModulCard({ id, title, description, content }) {
  const base = "inline-block bg-brand text-white px-btn-x py-btn-y rounded-btn";
  const interaction = "hover:bg-brand-700 transition-colors";
  const focus =
    "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-700";

  const [isOpen, setIsOpen] = useState(false);
  const panelId = `module-panel-${id}`;
  const buttonRef = useRef(null);
  const panelRef = useRef(null);

  function toggleOpen() {
    setIsOpen((s) => !s);
  }

  useEffect(() => {
    if (!isOpen) return;
  }, [isOpen]);

  return (
    <Card className="flex flex-col items-center text-center gap-3">
      <div>
        <TitleSection type="h3" className="text-left">
          {title}
        </TitleSection>
        {description ? (
          <p className="text-justify leading-relaxed">{description}</p>
        ) : (
          ""
        )}
        <div className="mt-4 sm:mt-6 md:mt-8">
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={toggleOpen}
            className={`${base} ${interaction} ${focus}`}
          >
            {isOpen ? "Ocultar" : "Ver contenido"}
          </button>
        </div>
        <div
          id={panelId}
          ref={panelRef}
          role="region"
          aria-live="polite"
          className={`w-full text-left transition-all duration-200 ease-out overflow-hidden ${
            isOpen ? "max-h-60 opacity-100 mt-3" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="text-sm text-slate-700 leading-relaxed px-2">
            {content.map((c, index) => (
              <li key={index}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
export default ModulCard;
