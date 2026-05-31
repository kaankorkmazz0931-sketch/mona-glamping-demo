"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Ana Sayfa", href: "/" },
  { name: "Suitelerimiz", href: "/suites" },
  { name: "Deneyimler", href: "/experience" },
  { name: "Galeri", href: "/gallery" },
  { name: "İletişim", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-beige-light/80 backdrop-blur-md border-b border-forest/5 py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex flex-col">
            <span className="font-serif text-2xl md:text-3xl tracking-wide text-forest transition-colors duration-300">
              MONA
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-earth-brown font-light -mt-1 group-hover:text-forest transition-colors duration-300">
              Glamping Suites
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium tracking-wider uppercase transition-colors relative py-1 ${
                    isActive ? "text-forest" : "text-forest/75 hover:text-forest"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-earth-brown"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+905300000000"
              className="flex items-center space-x-2 text-sm text-forest/80 hover:text-forest transition-colors px-3 py-2 border border-forest/10 rounded-full hover:bg-beige-dark/40"
            >
              <Phone className="w-4 h-4" />
              <span>Arayın</span>
            </a>
            <Link
              href="/reservation"
              className="flex items-center space-x-2 text-sm bg-forest text-beige-light hover:bg-forest-light transition-colors px-6 py-2.5 rounded-full font-medium tracking-wide shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Rezervasyon</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-forest focus:outline-none"
            aria-label="Menüyü Aç"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-beige-light pt-28 px-8 flex flex-col justify-between pb-12"
          >
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-serif text-3xl tracking-wide transition-colors ${
                      isActive ? "text-earth-brown" : "text-forest"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-col space-y-4">
              <a
                href="tel:+905300000000"
                className="flex items-center justify-center space-x-2 w-full py-4 border border-forest/20 rounded-full font-medium text-forest hover:bg-beige-dark"
              >
                <Phone className="w-5 h-5" />
                <span>+90 530 000 00 00</span>
              </a>
              <Link
                href="/reservation"
                className="flex items-center justify-center space-x-2 w-full py-4 bg-forest text-beige-light rounded-full font-medium hover:bg-forest-light shadow-md"
              >
                <Calendar className="w-5 h-5" />
                <span>Hemen Rezervasyon Yap</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
