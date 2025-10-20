module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2563EB",
          700: "#1D4ED8",
        },
        accent: { DEFAULT: "#FBBF24" },
        surface: { DEFAULT: "#EFF8FF" },
        text: {
          base: "#334155",
          strong: "#0F172A",
          muted: "#64748B",
        },
        neutral: { DEFAULT: "#F9FAFB" },
      },
      spacing: {
        // Para secciones
        "section-sm": "2rem",
        "section-md": "4rem",
        "section-lg": "6rem",
        // Para botones
        "btn-x": "1.5rem",
        "btn-y": "0.75rem",
      },
      borderRadius: {
        btn: "0.5rem",
        card: "0.75rem",
      },
      boxShadow: {
        card: "0 6px 18px rgba(15,23,42,0.06)",
        "sm-soft": "0 2px 6px rgba(15,23,42,0.04)",
      },
      fontFamily: {
        heading: ["Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Hero / display
        hero: ["2.25rem", { lineHeight: "2rem" }], // ~24px (móvil)
        "hero-lg": ["3.75rem", { lineHeight: "3.25rem" }], // ~48px (desktop)

        // Headings
        h1: ["2rem", { lineHeight: "2.5rem" }], // 32px
        h2: ["1.5rem", { lineHeight: "2rem" }], // 24px

        // Body / copy
        "body-lg": ["1.125rem", { lineHeight: "1.75rem" }], // 18px
        "body-md": ["1rem", { lineHeight: "1.5rem" }], // 16px
        "body-sm": ["0.875rem", { lineHeight: "1.25rem" }], //14px
      },
      // tokens semánticos
      lineHeight: {
        "tight-hero": "1.08",
        normal: "1.5",
        relaxed: "1.75",
      },
    },
  },
  plugins: [],
};
