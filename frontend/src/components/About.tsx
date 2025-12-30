// src/components/About.tsx
import React from "react";
import aboutImage from "../assets/about.jpeg"

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 bg-white flex flex-col md:flex-row items-center justify-center gap-16 px-6 md:px-12 lg:px-24"
    >
      {/* Imagen */}
      <div className="md:w-1/2 w-full flex justify-center">
        <div className="relative w-full max-w-sm md:max-w-md aspect-[3/4] rounded-3xl overflow-hidden shadow-lg">
          <img
            src={aboutImage}
            alt="Coaches profesionales"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Texto */}
      <div className="md:w-1/2 w-full text-center md:text-left space-y-6">
        <h2 className="text-3xl md:text-4xl font-heading font-semibold text-neutral-dark">
          Sobre Nosotras
        </h2>
        <p className="text-lg text-neutral-dark/80 leading-relaxed">
          Somos <span className="font-semibold text-primary">Laura y Ana</span>,
          apasionadas por el desarrollo del talento humano y organizacional.
          Nuestra pasión es acompañar a personas y empresas en sus procesos de
          transformación, crecimiento y liderazgo consciente, combinando
          herramientas de Recursos Humanos estratégicos y Coaching profesional.
        </p>
        <p className="text-lg text-neutral-dark/80 leading-relaxed">
          Nos especializamos en brindar soluciones a medida, incluyendo cursos,
          talleres y programas de formación personalizados, diseñados según las
          necesidades y objetivos específicos de cada cliente. Creemos en el
          aprendizaje práctico, vivencial y orientado a resultados reales y
          sostenibles. Contamos con una sólida trayectoria en gestión del
          talento, desarrollo de equipos, selección de personal y procesos de
          cambio organizacional. Trabajamos desde un enfoque cercano, empático y
          estratégico, acompañando a nuestros clientes en cada etapa de su
          evolución. Nos inspira ver a las personas crecer, descubrir su
          potencial y generar impacto positivo en sus entornos laborales y
          personales.
        </p>
        <p><span className="font-semibold text-black">Lic. Laura Ardini y Lic. Ana Gallo</span></p>
      </div>
    </section>
  );
}
