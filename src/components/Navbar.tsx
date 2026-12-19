import { useState } from "react";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200/70 bg-white/90 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400 text-zinc-950">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v6.5" />
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H11" />
              <path d="M18.42 9.61a2.1 2.1 0 1 1 2.97 2.97L14.5 19.5 11 20.5l1-3.5Z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-zinc-950">
            Keyra
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:absolute md:left-1/2 md:flex md:-translate-x-1/2">
          <a
            href="#caracteristicas"
            className="text-sm font-medium text-zinc-800 transition hover:text-zinc-950"
          >
            Caracteristicas
          </a>
          <a
            href="#seguridad"
            className="text-sm font-medium text-zinc-800 transition hover:text-zinc-950"
          >
            Seguridad
          </a>
          <a
            href="#como-funciona"
            className="text-sm font-medium text-zinc-800 transition hover:text-zinc-950"
          >
            Como funciona
          </a>
          <a
            href="#faq"
            className="text-sm font-medium text-zinc-800 transition hover:text-zinc-950"
          >
            FAQ
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-lg bg-zinc-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 cursor-pointer">
            Iniciar sesion
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 md:hidden cursor-pointer"
          aria-label="Abrir menu"
        >
          {menuOpen ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-zinc-200 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <a
              href="#caracteristicas"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-zinc-800"
            >
              Caracteristicas
            </a>
            <a
              href="#seguridad"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-zinc-800"
            >
              Seguridad
            </a>
            <a
              href="#como-funciona"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-zinc-800"
            >
              Como funciona
            </a>
            <a
              href="#faq"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-zinc-800"
            >
              FAQ
            </a>
            <div className="mt-2 border-t border-zinc-100 pt-3">
              <button className="w-full rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white cursor-pointer">
                Iniciar sesion
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}