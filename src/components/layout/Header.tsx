import { Link } from "@tanstack/react-router";
import { useState } from "react";
import logo from "@/assets/zevar-logo.png";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/trending", label: "Trending" },
  { to: "/collection", label: "Collection" },
  { to: "/experience", label: "Experience" },
  { to: "/about", label: "About" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-[500] border-b border-[var(--gold)]/10 bg-[var(--obsidian)]/70 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        {/* Logo Wrapper */}
        <div className="flex flex-1 items-center">
          <Link to="/" className="flex items-center gap-4 mr-8">
            <img src={logo} alt="Zevar" className="h-9 w-9 rounded-full object-cover shadow-gold-sm" />
            <div className="font-serif-luxury whitespace-nowrap text-lg font-semibold tracking-[0.4em] text-[var(--gold)]">
              ZEVAR
            </div>
          </Link>
        </div>

        {/* Desktop nav - Centered */}
        <nav className="hidden flex-1 items-center justify-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-[var(--gold)] after:scale-x-100" }}
              inactiveProps={{ className: "text-foreground/70 hover:text-[var(--gold)]" }}
              className="relative px-3 py-2 text-[10px] lg:px-4 lg:text-xs uppercase tracking-[0.3em] transition-colors after:absolute after:inset-x-4 after:bottom-1 after:h-px after:scale-x-0 after:bg-[var(--gold)] after:transition-transform"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side - Balanced */}
        <div className="flex flex-1 items-center justify-end gap-3">
          {/* Admin pill — desktop only */}
          <Link
            to="/admin"
            className="hidden rounded-full border border-[var(--gold)]/40 px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-[var(--gold)] transition hover:bg-[var(--gold)]/10 md:inline-flex"
          >
            Admin
          </Link>

          {/* Hamburger — mobile only */}
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--gold)]/30 text-[var(--gold)] md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-px w-full bg-current transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute left-0 top-1.5 h-px w-full bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-3 h-px w-full bg-current transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <nav className="border-t border-[var(--gold)]/10 bg-[var(--obsidian)]/95 backdrop-blur md:hidden">
          <div className="container mx-auto flex flex-col px-6 py-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "text-[var(--gold)]" }}
                inactiveProps={{ className: "text-foreground/70" }}
                onClick={() => setOpen(false)}
                className="py-3 text-sm uppercase tracking-[0.3em]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="mt-2 mb-3 self-start rounded-full border border-[var(--gold)]/40 px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]"
            >
              Admin
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}