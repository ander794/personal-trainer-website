"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

const NAV_ITEMS = [
  { key: "whyMe", href: "#why-me" },
  { key: "expertise", href: "#expertise" },
  { key: "workshops", href: "#workshops" },
  { key: "contact", href: "#contact" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);
    const href = e.currentTarget.getAttribute("href");
    if (href?.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            setIsOpen(false);
          }}
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-warm-dark"
          aria-label="Dori Hajdu - Home"
        >
          {/* Icon mark — hammerhead shark */}
          <svg
            width="34"
            height="34"
            viewBox="0 0 34 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0"
            aria-hidden="true"
          >
            {/* Shark body — torpedo shape */}
            <path
              d="M6 17 C6 13 10 10.5 18 12 L27 14 L27 20 L18 22 C10 23.5 6 21 6 17 Z"
              className="text-primary"
              fill="currentColor"
            />
            {/* Hammerhead (cephalofoil) — distinctive flat T-shaped head */}
            <rect
              x="25"
              y="10"
              width="9"
              height="14"
              rx="2"
              className="text-primary"
              fill="currentColor"
            />
            {/* Dorsal fin */}
            <path
              d="M15 12 L12 3 L21 12 Z"
              className="text-accent"
              fill="currentColor"
            />
            {/* Caudal fin upper lobe */}
            <path
              d="M7 15 L1 8 L6 17 Z"
              className="text-primary"
              fill="currentColor"
            />
            {/* Caudal fin lower lobe */}
            <path
              d="M7 19 L1 26 L6 17 Z"
              className="text-primary"
              fill="currentColor"
            />
            {/* Pectoral fin */}
            <path
              d="M18 21 L15 30 L23 21 Z"
              className="text-accent"
              fill="currentColor"
            />
            {/* Eye */}
            <circle cx="30.5" cy="16.5" r="1" fill="white" />
          </svg>
          <span>
            <span className="text-primary">D</span>ori
            <span className="ml-1 font-light text-muted">Hajdu</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={handleNavClick}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {t(item.key)}
            </a>
          ))}
          <LanguageSwitcher />
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitcher />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-warm-gray"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            type="button"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 top-[60px] z-40 bg-background/98 backdrop-blur-sm md:hidden">
          <nav
            className="flex flex-col items-center gap-2 px-6 pt-8"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={handleNavClick}
                className="w-full rounded-xl py-4 text-center text-lg font-medium text-foreground transition-colors hover:bg-warm-gray hover:text-primary"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
