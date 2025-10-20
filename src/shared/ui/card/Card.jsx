function Card({ children, className = "" }) {
  return (
    <article className={`bg-white rounded-card p-6 shadow-card ${className}`}>
      {children}
    </article>
  );
}

export default Card;
