"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Menu, X } from "lucide-react";
import Link from "next/link";

function Navbar() {
  const { theme, setTheme } = useTheme();

  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 1020);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Prevent background scrolling when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const navItems = [
    { name: "Home", id: "home", link: "#home" },
    { name: "About", id: "about", link: "#about" },
    { name: "Technologies", id: "portfolio", link: "#portfolio" },
    { name: "Projects", id: "projects", link: "#projects" },
    { name: "Contact", id: "contact", link: "#contact" },
  ];

  const handleNavigation = (id: string) => {
    setIsMenuOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-colors duration-300
        ${
          scrolled
            ? theme === "dark"
              ? "bg-[#F8F2E7] h-[110px]"
              : "bg-black h-[110px]"
            : "bg-transparent h-[100px]"
        }
      `}
    >
      <div className="pl-10 md:pl-0 max-w-[1235px] mx-auto items-center h-full grid grid-cols-[1fr_5fr_1fr]">
        {/* Logo */}
        <div>
          <h1
            className={`logo-font text-3xl transition-colors duration-300 ${
              scrolled
                ? theme === "dark"
                  ? "text-black mt-2"
                  : "text-white mt-2"
                : "text-[var(--hero-text)] md:mt-6"
            }`}
          >
            Aarohi
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center h-full">
          {theme === "dark" ? (
            <img src="/light-left.png" className="w-30" />
          ) : (
            <img src="/left.png" className="w-30" />
          )}

          <div className="px-10 bg-[var(--hero-nav-bg)] flex h-full items-center w-full justify-center">
            <ul className="flex gap-6 text-[var(--hero-nav-text)] font-semibold">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    className="cursor-pointer"
                    onClick={() => handleNavigation(item.id)}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {theme === "dark" ? (
            <img src="/light-right.png" className="w-30" />
          ) : (
            <img src="/right.png" className="w-30" />
          )}
        </div>

        {/* Right Actions */}
        <div className="flex justify-end items-center gap-3">
          {/* Theme Toggle */}
          <button
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:scale-105 ${
              scrolled
                ? theme === "dark"
                  ? "bg-black text-white"
                  : "bg-[#F8F2E7] text-black"
                : "bg-[var(--hero-nav-bg)] text-[var(--hero-nav-text)]"
            }`}
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Contact Button */}
          <Link href="#contact" className="hidden sm:flex">
            <button
              className={`cursor-pointer px-3 ml-2 py-2 rounded-lg text-[17px] transition-all duration-300 ${
                scrolled
                  ? theme === "dark"
                    ? "bg-[#F8F2E7] text-black"
                    : "bg-black text-white"
                  : "bg-[var(--hero-button-bg)] text-[var(--hero-button-text)]"
              }`}
            >
              Contact Us
            </button>
          </Link>

          {/* Mobile Menu Toggle */}
          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden flex items-center justify-center transition-colors duration-300 ${
              scrolled
                ? theme === "dark"
                  ? "text-black"
                  : "text-white"
                : "text-[var(--hero-text)]"
            }`}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Full Screen Menu */}
      <div
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center
          transition-all duration-500 ease-in-out
          ${
            theme === "dark" ? "bg-[#F8F2E7] text-black" : "bg-black text-white"
          }
          ${
            isMenuOpen
              ? "translate-x-0 opacity-100 visible"
              : "translate-x-full opacity-0 invisible"
          }
        `}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-7 right-6 p-2 hover:rotate-90 transition-transform duration-300"
          aria-label="Close menu"
        >
          <X size={32} />
        </button>

        {/* Menu Links */}
        <ul className="flex flex-col items-center gap-8">
          {navItems.map((item, index) => (
            <li
              key={item.id}
              className={`transition-all duration-500 ${
                isMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{
                transitionDelay: isMenuOpen ? `${index * 100}ms` : "0ms",
              }}
            >
              <button
                onClick={() => handleNavigation(item.id)}
                className="text-3xl sm:text-4xl font-bold hover:opacity-60 transition-opacity"
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>

        {/* Footer Text */}
        <p className="absolute bottom-8 text-sm opacity-60">
          © 2026 Aarohi Modi
        </p>
      </div>
    </header>
  );
}

export default Navbar;
