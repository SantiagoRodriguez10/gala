import React, { useState } from "react";
import CourseModal from "./CourseModal";
import { coursesData } from "../../data/coursesData";

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"empresa" | "personas">("empresa");


  // 📘 Texto explicativo para cada pestaña
  const tabDescription = {
    empresa:
      "Nos ocupamos de que tu empresa sea el mejor lugar para trabajar, generando sentido de pertenencia, motivación y productividad asociados a la Felicidad y el Bienestar organizacional.",
    personas:
      "Cursos enfocados en el crecimiento personal y profesional, para mejorar tus habilidades comunicativas y tu confianza.",
  };

  return (
    <section
      id="courses"
      className="py-24 bg-gradient-to-b from-white to-rose-50"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Nuestros Cursos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubrí programas diseñados para impulsar tu desarrollo personal y
            profesional.
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex justify-center mb-8" data-aos="fade-up">
          <button
            onClick={() => setActiveTab("empresa")}
            className={`px-6 py-2 rounded-l-lg font-medium transition-all duration-300 ${activeTab === "empresa"
              ? "bg-rose-500 text-white"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-rose-100"
              }`}
          >
            Empresas
          </button>
          <button
            onClick={() => setActiveTab("personas")}
            className={`px-6 py-2 rounded-r-lg font-medium transition-all duration-300 ${activeTab === "personas"
              ? "bg-rose-500 text-white"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-rose-100"
              }`}
          >
            Personas
          </button>
        </div>

        {/* Descripción dinámica */}
        <p
          className="text-center text-gray-700 max-w-2xl mx-auto mb-12 text-base md:text-lg leading-relaxed"
          data-aos="fade-up"
        >
          {tabDescription[activeTab]}
        </p>

        {/* Cursos */}
        <div className="grid md:grid-cols-3 gap-10">
          {coursesData[activeTab].map((course, index) => (
            <div
              key={course.id}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex flex-col justify-between min-h-60">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 hover:line-clamp-none transition-all duration-300">
                    {course.description}
                  </p>

                </div>
                <button
                  onClick={() => setSelectedCourse(course)}
                  className="mx-6 inline-block text-center bg-rose-500 text-white py-2 px-5 rounded-lg font-medium hover:bg-rose-600 transition-all"
                >
                  <p className="font-bold">Ver Demo</p>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <CourseModal
          isOpen={!!selectedCourse}
          onClose={() => setSelectedCourse(null)}
          title={selectedCourse.title}
          description={selectedCourse.description}
          videoUrl={selectedCourse.videoUrl}
          images={selectedCourse.images}
        />
      )}

      <h2 className="pt-20 text-center text-2xl md:text-3xl font-semibold text-gray-800 tracking-wide leading-relaxed">
        “Desarrollamos personas. <span className="text-rose-500">Potenciamos organizaciones.</span>”
      </h2>

    </section>
  );
}
