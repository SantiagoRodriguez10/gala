export default function Footer() {
  return (
    <footer className="bg-rose-100 text-gray-700 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo / Nombre */}
        <div className="text-center md:text-left space-y-2">
          <h3 className="text-2xl font-semibold tracking-tight text-gray-800">
            Gala Consultora
          </h3>
          <p className="text-sm text-gray-500 tracking-wide">
            © {new Date().getFullYear()} Todos los derechos reservados.
          </p>
        </div>

        {/* Links rápidos */}
        <div className="flex gap-6 text-sm">
          <a
            href="#about"
            className="hover:text-rose-600 transition-colors"
          >
            Sobre Nosotras
          </a>
          <a
            href="#services"
            className="hover:text-rose-600 transition-colors"
          >
            Servicios
          </a>
          <a
            href="#courses"
            className="hover:text-rose-600 transition-colors"
          >
            Cursos
          </a>
          <a
            href="#contact"
            className="hover:text-rose-600 transition-colors"
          >
            Contacto
          </a>
        </div>

        {/* Redes sociales */}
        <div className="flex justify-center md:justify-end gap-4">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white shadow-sm border border-rose-200 flex items-center justify-center hover:bg-rose-100 hover:border-rose-300 transition-all"
          >
            <i className="fa-brands fa-instagram text-xl text-gray-700"></i>
          </a>

          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white shadow-sm border border-rose-200 flex items-center justify-center hover:bg-rose-100 hover:border-rose-300 transition-all"
          >
            <i className="fa-brands fa-linkedin text-xl text-gray-700"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
