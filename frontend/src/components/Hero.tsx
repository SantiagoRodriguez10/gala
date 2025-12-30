export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center text-center bg-neutral-light min-h-[90vh] overflow-hidden"
    >
      {/* Imagen de fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80')",
        }}
      ></div>

      {/* Capa de color semitransparente */}
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-transparent"></div>

      {/* Contenido principal */}
      <div className="relative z-10 max-w-3xl px-6">
        <h1 className="text-4xl md:text-5xl font-heading font-semibold text-neutral-dark mb-6 leading-tight">
          Descubrí tu voz, potenciá tu presencia y hablá con confianza
        </h1>
        <p className="text-lg md:text-xl text-neutral-dark/80 mb-8">
          Coaching en oratoria, comunicación y desarrollo personal para brillar
          en cada escenario.
        </p>

        <a
          href="#contact"
          className="inline-block px-8 py-3 rounded-full text-white font-semibold text-lg bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-md"
        >
          Comenzá hoy
        </a>
      </div>
    </section>
  );
}
