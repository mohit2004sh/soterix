
"use client";

import { useState } from "react";

import Logo from "./Logo";
import Navigation from "./Navigation";
import HeaderActions from "./HeaderActions";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }


  
  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] h-24 w-full bg-[#0D4F86]">

      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-10">

        <div className="flex min-h-[76px] items-center justify-between gap-4 lg:min-h-[96px]">

          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <Navigation />
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:block">
            <HeaderActions />
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-md text-white hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? (
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-white/20 pb-5 pt-4 lg:hidden"
          >
            <Navigation
              mobile
              onNavigate={closeMenu}
            />

            <div className="mt-5 border-t border-white/20 pt-4">
              <HeaderActions />
            </div>
          </div>
        )}

      </div>

    </header>
  );
}
