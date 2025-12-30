import galaLogo from "../assets/galaLogo2.png"
export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="container flex items-center justify-between py-4">
        {/* Logo o nombre de marca */}
        <div className="text-2xl font-heading font-semibold text-primary tracking-wide">
          <a href="#hero" className="block">
            <img
              src={galaLogo}
              alt="logo"
              className="w-32 md:w-40 h-auto object-contain"
            />
          </a>

        </div>

        {/* Navegación */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-neutral-dark hover:text-primary">
            Sobre Nosotras
          </a>
          <a href="#services" className="text-neutral-dark hover:text-primary">
            Servicios
          </a>
          <a href="#courses" className="text-neutral-dark hover:text-primary">
            Cursos
          </a>
          <a href="#contact" className="text-neutral-dark hover:text-primary">
            Contacto
          </a>
        </nav>

        {/* Botón destacado */}
        <a
          href="https://wa.me/5493516658014"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-block px-5 py-2 rounded-full text-white font-semibold bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-md"
        >
          Escribinos
        </a>

        {/* Menú móvil */}
        <button className="md:hidden text-neutral-dark text-2xl">
          ☰
        </button>
      </div>
    </header>
  );
}
