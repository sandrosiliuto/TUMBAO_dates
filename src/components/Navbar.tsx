/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { name: "Inicio", href: "#inicio" },
  { name: "Concepto", href: "#concepto" },
  { name: "¿Cómo funciona?", href: "#funcionamiento" },
  { name: "Calendario", href: "#calendario" },
  { name: "Info Práctica", href: "#info" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#inicio" onClick={() => setIsOpen(false)}>
          <Logo />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-display font-medium hover:text-coral transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/34666667542?text=Hola%2C+quiero+informaci%C3%B3n+sobre+TUMBAO_dates" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-coral text-white-broken px-5 py-2 rounded-full text-sm font-display font-semibold hover:bg-ocean transition-all"
          >
            Reservar
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-ocean"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass shadow-xl md:hidden flex flex-col p-6 gap-4 border-t border-arena/30"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-display font-medium py-2 border-b border-arena/20"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/34666667542?text=Hola%2C+quiero+informaci%C3%B3n+sobre+TUMBAO_dates" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-coral text-white-broken px-5 py-4 rounded-xl text-center font-display font-bold text-lg"
              onClick={() => setIsOpen(false)}
            >
              Reservar ahora
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
