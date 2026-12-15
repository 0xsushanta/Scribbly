"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandMark } from "./Brand";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const media = window.matchMedia?.("(min-width: 761px)");
    if (!media) return;

    const closeAtDesktop = () => {
      if (media.matches) setIsOpen(false);
    };
    media.addEventListener("change", closeAtDesktop);
    return () => media.removeEventListener("change", closeAtDesktop);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="site-container header-inner" data-open={isOpen}>
        <Link
          href="/"
          className="brand header-brand"
          aria-label="Scribbly home"
          onClick={closeMenu}
        >
          <BrandMark />
          Scribbly
        </Link>
        <button
          ref={menuButtonRef}
          className="header-menu-button"
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="home-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
        <nav
          id="home-nav"
          className="header-nav"
          aria-label="Main navigation"
          data-open={isOpen}
        >
          <div className="site-nav">
            <a href="#product" onClick={closeMenu}>
              Product
            </a>
            <a href="#how-it-works" onClick={closeMenu}>
              How it works
            </a>
          </div>
          <div className="header-actions">
            <Link className="text-link" href="/login" onClick={closeMenu}>
              Log in
            </Link>
            <Link
              className="pill-link pill-link--accent"
              href="/signup"
              onClick={closeMenu}
            >
              Get started <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
