import { useState } from "react";
import Section from "shared/ui/section/Section";
import { questions } from "./data";
import FAQItem from "./FAQItem";
import TitleSection from "shared/ui/titleSection/TitleSection";

function FAQ() {
  const [openId, setOpenId] = useState(null);

  function handleToggle(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <Section id="faq">
      <TitleSection>Preguntas Frecuentes</TitleSection>
      <div className="space-y-3">
        {questions.map((q) => (
          <FAQItem
            key={q.id}
            id={q.id}
            question={q.question}
            answer={q.answer}
            isOpen={openId === q.id}
            onToggle={() => handleToggle(q.id)}
          />
        ))}
      </div>
    </Section>
  );
}

export default FAQ;
