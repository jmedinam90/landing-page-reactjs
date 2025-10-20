function Section({
  id,
  children,
  className = "bg-white",
  spacing = "py-section-md",
}) {
  return (
    <section id={id} className={className}>
      <div className={`container mx-auto px-4 ${spacing}`}>{children}</div>
    </section>
  );
}

export default Section;
