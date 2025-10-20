// shared/ui/button/Button.jsx
import React from "react";

/**
 * Button reusable
 *
 * - Si pasas withHref={true} y href, renderiza un <a> (navegación).
 * - Si no, renderiza un <button> (acción).
 * - Evita usar href="#" para no provocar saltos al inicio.
 * - Props: onClick, href, withHref, type, disabled, className, ariaLabel
 */

function Button({
  children,
  href = undefined, // URL cuando usamos link
  withHref = false, // si true intentaremos renderizar <a>
  onClick = undefined, // callback para botón
  type = "button", // solo para <button>
  disabled = false,
  className = "",
  ariaLabel = undefined,
}) {
  const base = "inline-block bg-brand text-white px-btn-x py-btn-y rounded-btn";
  const interaction = "hover:bg-brand-700 transition-colors";
  const focus =
    "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-700";

  const disabledClasses = disabled ? "opacity-50 pointer-events-none" : "";
  const classes =
    `${base} ${interaction} ${focus} ${disabledClasses} ${className}`.trim();

  // Si explicitamente pedimos un link y hay href válido -> <a>
  if (withHref && href) {
    // Nota: si href es interno a la app con router, preferir <Link> del router.
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  // Por defecto usamos un <button> para acciones (open modal, submit, etc)
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

export default Button;
