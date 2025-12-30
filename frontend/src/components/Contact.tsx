export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-rose-50 to-white relative"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Título */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            ¡Hablemos!
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Si querés más información sobre nuestros cursos o servicios,
            escribinos y te responderemos a la brevedad.
          </p>
        </div>

        {/* Contenedor principal */}
        <div
          className="grid md:grid-cols-2 gap-12 items-center"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          {/* Texto izquierdo */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-800">
              ¿Tenés dudas o querés agendar una consulta?
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Nos encanta acompañar procesos de crecimiento personal y
              profesional. Podés completar nuestro formulario o escribirnos
              directamente por WhatsApp para coordinar una llamada o sesión.
            </p>

            <a
              href="https://wa.me/5493516658014?text=¡Hola! Me gustaría recibir más información sobre los cursos y servicios."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-rose-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-rose-600 transition-all"
            >
              💬 Escribir por WhatsApp
            </a>
          </div>

          {/* Botón al Google Forms */}
          <div
            className="bg-white rounded-2xl shadow-xl p-10 flex flex-col items-center justify-center text-center gap-6"
            data-aos="zoom-in"
          >
            <h3 className="text-xl font-semibold text-gray-800">
              Completar Formulario
            </h3>
            <p className="text-gray-600">
              Dejanos tu consulta y te responderemos a la brevedad.
            </p>

            <a
              href="https://forms.gle/KWwMQgDYBrVTjJL98"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-medium hover:opacity-90 transition-all shadow-md"
            >
              Ir al Formulario
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
