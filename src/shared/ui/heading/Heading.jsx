function Heading({ level = 1, className = "", children }) {
  const map = {
    1: {
      Tag: "h1",
      classes:
        "text-hero lg:text-hero-lg font-heading font-bold text-text-strong",
    },
    2: {
      Tag: "h2",
      classes: "text-h1 lg:text-h1 font-heading font-semibold text-text-strong",
    },
  };

  const { Tag, classes } = map[level] || map[1];

  return <Tag className={`${classes} ${className}`}>{children}</Tag>;
}

export default Heading;
