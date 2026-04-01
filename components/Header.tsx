"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bg border-b-4 border-ink">
      <div className="max-w-5xl mx-auto px-10 md:px-20 h-[72px] flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="font-display text-2xl text-ink tracking-widest hover:text-rust transition-colors">
          SANDARA<span className="text-rust">.</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`block px-4 py-1.5 font-sans text-[11px] tracking-[0.15em] uppercase transition-all
                  ${pathname === link.href
                    ? "bg-ink text-bg"
                    : "text-muted hover:text-ink hover:bg-paper"
                  }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button className="md:hidden flex flex-col gap-[5px] p-1" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className={`block w-[22px] h-[2px] bg-ink transition-transform duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block w-[22px] h-[2px] bg-ink transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-[22px] h-[2px] bg-ink transition-transform duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="md:hidden bg-paper border-t-2 border-ink">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
              className={`block px-10 py-3.5 font-sans text-[11px] tracking-[0.15em] uppercase border-b border-border transition-colors
                ${pathname === link.href ? "bg-ink text-bg" : "text-muted hover:bg-rust hover:text-bg"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
