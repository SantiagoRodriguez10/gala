import { Lightbulb, Mic, Users } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Mic className="w-10 h-10 text-primary" />,
      title: "Oratoria y Comunicación",
      description:
        "Desarrollá tu expresión verbal y corporal para transmitir con seguridad y naturalidad en cualquier entorno.",
    },
    {
      icon: <Users className="w-10 h-10 text-primary" />,
      title: "Coaching Personal y Grupal",
      description:
        "Acompañamiento personalizado o en equipos para potenciar habilidades de liderazgo, confianza y empatía.",
    },
    {
      icon: <Lightbulb className="w-10 h-10 text-primary" />,
      title: "Desarrollo Profesional",
      description:
        "Identificá tus fortalezas y objetivos para comunicar tu valor con claridad y abrir nuevas oportunidades.",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 bg-neutral-light text-center px-6 md:px-12 lg:px-24"
    >
      <h2
        className="text-3xl md:text-4xl font-heading font-semibold text-neutral-dark mb-12"
        data-aos="fade-up"
      >
        Nuestros Servicios
      </h2>
      <p className="pb-20">
        En Gala Consultora acompañamos a personas, equipos y organizaciones en procesos de transformación y desarrollo humano.
        Creamos experiencias únicas y personalizadas, diseñadas a partir de un diagnóstico previo que nos permite ofrecer intervenciones a medida, alineadas con los objetivos y la cultura de cada cliente.
        Nuestra fórmula: estrategia + empatía + acción.
      </p>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 150}
            className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="flex justify-center mb-6">{service.icon}</div>
            <h3 className="text-xl font-semibold text-neutral-dark mb-3">
              {service.title}
            </h3>
            <p className="text-neutral-dark/80 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
