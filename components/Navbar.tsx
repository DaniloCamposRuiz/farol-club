"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#experiencias", label: "Experiências" },
  { href: "#galeria", label: "Galeria" },
  { href: "#agenda", label: "Agenda" },
  { href: "#contato", label: "Contato" },
];

const WHATSAPP_URL =
  "https://wa.me/5513996700777?text=Olá!%20Gostaria%20de%20agendar%20uma%20remada%20no%20Farol%20Va'a%20Club.";

function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Farol Va'a Club logo"
      >
        {/* Lighthouse base */}
        <rect x="17" y="28" width="6" height="8" rx="1" fill="#0077B6" />
        {/* Lighthouse body */}
        <path d="M15 16 L25 16 L23 28 L17 28 Z" fill="#0077B6" />
        {/* Lighthouse stripes */}
        <rect x="15.5" y="19" width="9" height="2.5" fill="white" opacity="0.6" />
        <rect x="16.5" y="23" width="7" height="2.5" fill="white" opacity="0.6" />
        {/* Lighthouse top */}
        <rect x="16" y="11" width="8" height="5" rx="1" fill="#0077B6" />
        {/* Light beacon */}
        <rect x="18.5" y="8" width="3" height="3" rx="0.5" fill="#F4A261" />
        {/* Light rays */}
        <line x1="20" y1="8" x2="20" y2="5" stroke="#F4A261" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="8" x2="23" y2="6" stroke="#F4A261" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <line x1="20" y1="8" x2="17" y2="6" stroke="#F4A261" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        {/* Canoe paddle */}
        <path
          d="M6 34 Q10 30 14 26 Q18 22 22 18 Q26 14 30 10"
          stroke="#52B788"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Paddle blade top */}
        <ellipse cx="30.5" cy="9.5" rx="3.5" ry="2" transform="rotate(-45 30.5 9.5)" fill="#52B788" />
        {/* Paddle blade bottom */}
        <ellipse cx="5.5" cy="34.5" rx="3.5" ry="2" transform="rotate(-45 5.5 34.5)" fill="#52B788" />
      </svg>
      <div>
        <div className="font-heading font-bold text-lg leading-tight text-ocean dark:text-ocean-300">
          FAROL
        </div>
        <div className="font-heading text-xs font-semibold text-sand leading-tight tracking-wider">
          VA'A CLUB
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/90 dark:bg-gray-950/90 backdrop-blur-md shadow-lg shadow-ocean/5"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNavClick("#inicio")}
              className="hover:opacity-80 transition-opacity"
              aria-label="Ir para o início"
            >
              <Logo />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    activeSection === link.href.replace("#", "")
                      ? "text-ocean bg-ocean/10 dark:text-ocean-300"
                      : scrolled
                      ? "text-gray-700 dark:text-gray-300 hover:text-ocean hover:bg-ocean/5"
                      : "text-white hover:text-sand drop-shadow"
                  )}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                asChild
                size="sm"
                className="bg-green-500 hover:bg-green-600 text-white shadow-lg gap-2"
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Agendar remada pelo WhatsApp"
                >
                  <MessageCircle className="h-4 w-4" />
                  Agendar Remada
                </a>
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              className={cn(
                "md:hidden p-2 rounded-lg transition-colors",
                scrolled
                  ? "text-gray-700 dark:text-gray-300 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              )}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-72 bg-white dark:bg-gray-950 shadow-2xl md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
                <Logo />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                  aria-label="Fechar menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 p-6 space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all",
                      activeSection === link.href.replace("#", "")
                        ? "bg-ocean text-white"
                        : "text-gray-700 dark:text-gray-300 hover:bg-ocean/10 hover:text-ocean"
                    )}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="p-6 border-t border-gray-100 dark:border-gray-800">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-green-500 hover:bg-green-600 text-white gap-2"
                >
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Agendar Remada
                  </a>
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
