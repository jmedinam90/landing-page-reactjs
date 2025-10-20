function Text({ size = "md", className = "", children }) {
  const map = {
    lg: "text-body-lg",
    md: "text-body-md",
    sm: "text-body-sm",
  };

  return (
    <p className={`${map[size]} text-text-base ${className}`}>{children}</p>
  );
}

export default Text;
