function TitleSection({ type = "h2", id, children, className }) {
  return (
    <>
      {type !== "h2" ? (
        <h3
          {...(id ? (id = { id }) : "")}
          className={`font-semibold text-slate-900 ${className}`}
        >
          {children}
        </h3>
      ) : (
        <h2
          {...(id ? (id = { id }) : "")}
          className={`text-2xl lg:text-3xl font-bold text-slate-900 text-center mb-6 ${className}`}
        >
          {children}
        </h2>
      )}
    </>
  );
}

export default TitleSection;
