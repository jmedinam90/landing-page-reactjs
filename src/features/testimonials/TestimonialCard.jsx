import { useState, useRef, useEffect } from "react";
import Card from "shared/ui/card/Card";

function TestimonialCard({ id, name, avatar, role, quote }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `testimonial-panel-${id}`;
  const buttonRef = useRef(null);
  const panelRef = useRef(null);

  function toggleOpen() {
    setIsOpen((s) => !s);
  }

  // Soportar teclado: Enter / Space para toggle, Escape para cerrar
  function onKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleOpen();
    } else if (e.key === "Escape" && isOpen) {
      setIsOpen(false);
      // devolver foco al trigger para que el usuario no se pierda
      buttonRef.current?.focus();
    }
  }

  // Cuando se abre, hacemos focus al panel (opcional).
  // Aquí lo mantenemos sencillo: no movemos foco para preservar flujo natural.
  useEffect(() => {
    if (!isOpen) return;
    // Si quisieras, podrías hacer:
    // panelRef.current?.focus();
  }, [isOpen]);

  return (
    <Card className="flex flex-col items-center text-center gap-3">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={toggleOpen}
        onKeyDown={onKeyDown}
        className="flex flex-col items-center text-center gap-2 p-2 bg-transparent border-none cursor-pointer"
      >
        {avatar ? (
          <img
            src={avatar}
            alt={`Foto de ${name}`}
            className="w-16 h-16 rounded-full object-recover"
          />
        ) : (
          <div
            className="w-16 h-16 rounded-full bg-sky-100 flex items-center justify-center text-slate-600"
            aria-hidden="true"
          >
            {name?.slice(0.2).toUpperCase() || "👤"}
          </div>
        )}
        <h3 className="font-semibold text-slate-900">{name}</h3>
        {role ? <p className="text-sm text-slate-500">{role}</p> : null}
      </button>
      <div
        id={panelId}
        ref={panelRef}
        role="region"
        aria-live="polite"
        className={`w-full text-left transition-all duration-200 ease-out overflow-hidden ${
          isOpen ? "max-h-60 opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-sm text-slate-700 leading-realxed px-2">{quote}</p>
      </div>
    </Card>
  );
}

export default TestimonialCard;
