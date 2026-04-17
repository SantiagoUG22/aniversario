import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

import foto1 from '../assets/foto1.JPEG';
import foto2 from '../assets/foto2.JPEG';
import foto3 from '../assets/foto3.JPEG';
import foto4 from '../assets/foto4.JPEG';
import foto5 from '../assets/foto5.JPEG';
import foto6 from '../assets/foto6.JPEG';
import foto7 from '../assets/foto7.JPEG';
import foto8 from '../assets/foto8.JPEG';

export default function PhotoGallery() {
  const photos = [
    { id: 1, src: foto1, alt: "Memory 1" },
    { id: 2, src: foto2, alt: "Memory 2" },
    { id: 3, src: foto3, alt: "Memory 3" },
    { id: 4, src: foto4, alt: "Memory 4" },
    { id: 5, src: foto5, alt: "Memory 5" },
    { id: 6, src: foto6, alt: "Memory 6" },
    { id: 7, src: foto7, alt: "Memory 7" },
    { id: 8, src: foto8, alt: "Memory 8" },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto my-20 px-4">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold flex items-center gap-3">
          <Camera className="w-6 h-6 text-primary" />
          Galería de Memorias
        </h2>
        <div className="h-px bg-white/10 flex-1 ml-8 hidden md:block" />
      </div>

      <div className="columns-2 md:columns-3 lg:columns-4 gap-3 lg:gap-4 space-y-3 lg:space-y-4">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 0.98 }}
            className="group rounded-2xl overflow-hidden relative glass cursor-pointer break-inside-avoid"
          >
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="w-full h-auto block transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-20">
              <p className="text-sm font-medium">✨</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
