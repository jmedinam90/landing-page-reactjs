import { useEffect, useRef, useState } from "react";
import Card from "shared/ui/card/Card";

function FAQItem({ id, question, answer, isOpen = false, onToggle }) {
  const panelRef = useRef(null);
  const buttonRef = useRef(null);
  const [maxHeight, setMaxHeight] = useState("0px");
  const [prefersReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    if (isOpen) {
      const el = panelRef.current;
      if (el) {
        const height = el.scrollHeight;
        setMaxHeight(`${height}px`);
      }
    } else {
      setMaxHeight("0px");
    }
  }, [isOpen, answer]);

  const panelId = `faq-panel-${id}`;
  const buttonId = `faq-button-${id}`;

  return (
    <Card>
      <div className="flex items-center gap-3">
        <button
          id={buttonId}
          ref={buttonRef}
          type="button"
          className={`flex flex-1 justify-between text-left p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-700 ${
            isOpen ? "bg-slate-50" : "hover:bg-slate-50"
          }`}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="font-medium text-slate-900">{question}</span>

          <div className="flex items-center">
            <span
              aria-hidden="true"
              className="w-8 h-8 flex items-center justify-center rounded-md bg-sky-100 text-slate-700"
            >
              {isOpen ? "x" : "+"}
            </span>
          </div>
        </button>
      </div>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        ref={panelRef}
        style={{
          maxHeight: maxHeight,
          opacity: isOpen ? 1 : 0,
          overflow: "hidden",
          transition: prefersReducedMotion
            ? "none"
            : "max-height 280ms ease, opacity 220ms ease",
        }}
        className="mt-2"
      >
        <div className="p-3 text-sm text-slate-700 bg-slate-50 rounded-b-md">
          {answer}
        </div>
      </div>
    </Card>
  );
}

export default FAQItem;
