"use client"

export function Footer() {
  return (
    <footer className="bg-brand-primary py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          {/* Logo */}
          <div className="font-orbitron text-3xl font-extrabold text-white tracking-tight">CRECEN IA</div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-8">
            <a href="#inicio" className="text-white/70 hover:text-white transition-colors font-inter font-medium">
              Inicio
            </a>
            <a href="#servicios" className="text-white/70 hover:text-white transition-colors font-inter font-medium">
              Servicios
            </a>
            <a
              href="#sobre-nosotros"
              className="text-white/70 hover:text-white transition-colors font-inter font-medium"
            >
              Sobre Nosotros
            </a>
            <a href="#contacto" className="text-white/70 hover:text-white transition-colors font-inter font-medium">
              Contacto
            </a>
          </nav>
        </div>

        {/* Copyright with divider line */}
        <div className="pt-8 border-t border-white/20 text-center">
          <p className="font-inter text-white/60 text-sm">© 2025 CrecenIA. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
