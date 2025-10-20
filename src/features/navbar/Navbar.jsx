import React, { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "shared/config/constants";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // Estado para el menu Abierto o Cerrado, Default Cerrado
  const navRef = useRef(null); // Referencia al contenedor del nav (para detectar clicks fuera)
  const toggleRef = useRef(null); // Referencia al botón toggle para devolver foco cuando se cierra

  // Función que abre y cierra el menu
  function toggleMenu() {
    setIsOpen((prev) => !prev);
  }

  // Extra del funcionamiento pero que ayuda a tener una mejor consistencia
  // Cerrar el menú dando click fuera
  useEffect(() => {
    function handleClickOutside(e) {
      if (isOpen && navRef.current && !navRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Cierra con ESC
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <header className="py-4 border-b">
      <nav className="container mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="font-semibold text-lg">
          React Course
        </a>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-sm text-slate-700 hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
        </div>
        {/* Bóton toggle mobile */}
        <button
          ref={toggleRef}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          className="md:hidden p-2 rounded focus:outline-none focus:ring-2 focus:ring-brand-700"
        >
          {isOpen ? (
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Menu mobile */}
      <div
        ref={navRef}
        className={`md:hidden transition-all duration-200 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-4 py-2 flex flex-col gap-2 bg-white shadow">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={toggleMenu}
              className="block py-2 px-3 rounded text-slate-700 hover:bg-surface"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
