import { useEffect, useRef, useState } from "react";
import Section from "shared/ui/section/Section";
import Card from "shared/ui/card/Card";
import Button from "shared/ui/button/Button"; // tu Button corregido (con onClick)
import TitleSection from "shared/ui/titleSection/TitleSection";
import { PHONE, EMAIL } from "shared/config/constants";

export default function Contact() {
  // Estados UI / form
  const [isOpen, setIsOpen] = useState(false); // si el panel está abierto
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const [formData, setFormData] = useState({ email: "", message: "" });
  const [errors, setErrors] = useState({});

  // Refs para foco / medición
  const openerRef = useRef(null); // botón que abre (para devolver foco)
  const firstInputRef = useRef(null); // para enfocar el primer input al abrir
  const panelRef = useRef(null); // panel DOM (opcional para scrollIntoView)

  // --- Validación simple ---
  const validate = () => {
    const newErrors = {};
    const email = (formData.email || "").trim();
    const message = (formData.message || "").trim();

    if (!email) {
      newErrors.email = "El correo es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Correo no válido";
    }

    if (!message) {
      newErrors.message = "El mensaje es obligatorio";
    } else if (message.length < 10) {
      newErrors.message = "Debe tener al menos 10 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- Handlers ---
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSending(true);
    setErrors({});

    try {
      // Simulamos una llamada a API
      await new Promise((r) => setTimeout(r, 1000));
      setIsSent(true);
      setFormData({ email: "", message: "" });
    } catch (err) {
      setErrors({ general: "Error al enviar. Intenta de nuevo." });
    } finally {
      setIsSending(false);
    }
  }

  // --- Abrir / cerrar panel ---
  function openPanel() {
    setIsOpen(true);
    setIsSent(false);
    setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  }

  function closePanel() {
    setIsOpen(false);
    setErrors({});

    const triggerDiv = document.getElementById("contact-button");
    if (triggerDiv) triggerDiv.focus();
  }

  // --- Cerrar con Esc (accesibilidad) ---
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && isOpen) {
        closePanel();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  // --- Focus en primer input al abrir ---
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => {
        firstInputRef.current?.focus();
      }, 80);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // --- UI render ---
  return (
    <Section id="contact">
      <TitleSection>Contacto</TitleSection>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card: información */}
        <Card>
          <p className="text-sm text-slate-500">Teléfono</p>
          <p className="text-base lg:text-lg">
            <a href={`tel:${PHONE}`} className="text-slate-900 hover:underline">
              {PHONE}
            </a>
          </p>

          <p className="text-sm text-slate-500 mt-4">Correo</p>
          <p className="text-base lg:text-lg">
            <a
              href={`mailto:${EMAIL}`}
              className="text-slate-900 hover:underline"
            >
              {EMAIL}
            </a>
          </p>
        </Card>

        {/* Card: CTA */}
        <Card>
          <p className="text-base lg:text-lg text-slate-900">
            ¿Quieres contactarte con nosotros? Envíanos un mensaje dando clic en
            el botón.
          </p>

          <div className="mt-4" id="contact-button">
            {/* openerRef para devolver foco al cerrar; aria-expanded para accessibility */}
            <Button
              ref={openerRef}
              onClick={() => (isOpen ? closePanel() : openPanel())}
              ariaLabel="Abrir formulario de contacto"
              className="inline-block"
            >
              {isOpen ? "Ocultar formulario" : "Enviar Mensaje"}
            </Button>
          </div>
        </Card>
      </div>

      <div
        // referencia para scrollIntoView/focus.js
        ref={panelRef}
        role="region"
        aria-labelledby="contact-panel-title"
        className="mt-6"
      >
        <div
          className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out rounded-lg`}
          // max-height + opacity según estado
          style={{
            maxHeight: isOpen ? "600px" : "0px",
            opacity: isOpen ? 1 : 0,
          }}
          aria-hidden={!isOpen}
        >
          {/* panel contenido */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <TitleSection type="h3" id="contact-panel-title">
                  Enviar mensaje
                </TitleSection>
                <p className="text-sm text-slate-600 mt-1">
                  Escríbenos y te contestaremos a la brevedad.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={closePanel}
                  aria-label="Cerrar formulario"
                  className="rounded-md p-2 hover:bg-slate-100"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Body: form o success */}
            <div className="mt-4">
              {!isSent ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email-inline"
                      className="block text-sm font-medium text-slate-700"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="email-inline"
                      name="email"
                      type="email"
                      ref={firstInputRef} // focus al abrir
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tu@correo.com"
                      className="w-full border rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-700"
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "email-inline-error" : undefined
                      }
                    />
                    {errors.email && (
                      <p
                        id="email-inline-error"
                        className="text-sm text-red-600 mt-1"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message-inline"
                      className="block text-sm font-medium text-slate-700"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="message-inline"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Escribe tu mensaje..."
                      className="w-full border rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-700 min-h-[120px]"
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? "message-inline-error" : undefined
                      }
                    />
                    {errors.message && (
                      <p
                        id="message-inline-error"
                        className="text-sm text-red-600 mt-1"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {errors.general && (
                    <p className="text-sm text-red-600">{errors.general}</p>
                  )}

                  <div className="flex gap-3 justify-end pt-2">
                    <Button
                      type="button"
                      onClick={closePanel}
                      className="bg-gray-200 text-slate-800 hover:bg-gray-300"
                    >
                      Cancelar
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSending}
                      className="bg-brand text-white"
                    >
                      {isSending ? "Enviando..." : "Enviar"}
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-6">
                  <TitleSection type="h3">¡Mensaje enviado!</TitleSection>
                  <p className="text-slate-600 mt-2">
                    Gracias por contactarte. Te responderemos pronto.
                  </p>
                  <div className="mt-4 flex justify-center">
                    <Button
                      onClick={() => {
                        setIsSent(false);
                        closePanel();
                      }}
                      className="bg-brand text-white"
                    >
                      Cerrar
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
