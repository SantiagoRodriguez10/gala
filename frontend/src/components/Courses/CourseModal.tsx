interface CourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  videoUrl?: string;
  images?: string[];
  whatsappMessage?: string;
}

export default function CourseModal({
  isOpen,
  onClose,
  title,
  description,
  videoUrl,
  images,
  whatsappMessage,
}: CourseModalProps) {
  if (!isOpen) return null;

  const whatsappLink = `https://wa.me/5493510000000?text=${encodeURIComponent(
    whatsappMessage || `Hola! Quiero saber más sobre el curso "${title}".`
  )}`;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden relative"
        data-aos="zoom-in"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
        >
          ✕
        </button>

        <div className="p-6 md:p-10 space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
            {title}
          </h2>

          {videoUrl ? (
            // 📹 Video disponible
            <div className="aspect-video rounded-xl overflow-hidden shadow-md">
              <iframe
                src={videoUrl}
                title={title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : images && images.length > 0 ? (
            // 🖼️ Galería de imágenes
            <div className="grid grid-cols-2 gap-3">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${title} ${i}`}
                  className="rounded-lg object-cover"
                />
              ))}
            </div>
          ) : (
            // 🕳️ EMPTY STATE (no video ni imágenes)
            <div className="flex flex-col items-center justify-center py-12 text-gray-500 text-center">
              <div className="text-6xl mb-4 opacity-70">🎬</div>
              <p className="text-lg font-medium">Aún no hay un video disponible</p>
              <p className="text-sm mt-1">Pronto agregaremos contenido para este curso.</p>
            </div>
          )}


          <p className="text-gray-700 leading-relaxed">{description}</p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-rose-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-rose-600 transition-all"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
