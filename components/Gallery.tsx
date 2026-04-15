"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=85&auto=format&fit=crop",
    alt: "Pôr do sol dourado sobre o mar de Santos",
    caption: "Pôr do sol nas remadas do Farol Va'a",
    aspectRatio: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=85&auto=format&fit=crop",
    alt: "Grupo praticando canoa havaiana em Santos",
    caption: "Aula em grupo no mar calmo de Santos",
    aspectRatio: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=85&auto=format&fit=crop",
    alt: "Vista panorâmica do litoral de Santos",
    caption: "Roteiro da Orla de Santos",
    aspectRatio: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=800&q=85&auto=format&fit=crop",
    alt: "Canoa havaiana ao amanhecer no oceano",
    caption: "Remada ao amanhecer — experiência única",
    aspectRatio: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=85&auto=format&fit=crop",
    alt: "Praia de Santos com águas cristalinas",
    caption: "As águas de Santos nos aguardam",
    aspectRatio: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1593906012546-5ee6dc92ff40?w=800&q=85&auto=format&fit=crop",
    alt: "Praticantes de esporte aquático ao pôr do sol",
    caption: "Luau Paddle — evento especial do Farol",
    aspectRatio: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=85&auto=format&fit=crop",
    alt: "Lago tranquilo refletindo montanhas ao amanhecer",
    caption: "A paz da água como terapia",
    aspectRatio: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1527004013197-933b9a7b4d2c?w=800&q=85&auto=format&fit=crop",
    alt: "Pôr do sol vibrante sobre o oceano",
    caption: "Cada remada é uma obra de arte",
    aspectRatio: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&auto=format&fit=crop",
    alt: "Vista aérea da costa marinha",
    caption: "Santos vista de outro ângulo",
    aspectRatio: "normal",
  },
];

interface LightboxProps {
  images: typeof galleryImages;
  activeIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

function Lightbox({ images, activeIndex, onClose, onNext, onPrev }: LightboxProps) {
  const img = images[activeIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
        onClick={onClose}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-10"
          aria-label="Fechar galeria"
        >
          <X className="h-8 w-8" />
        </button>

        {/* Counter */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/60 text-sm">
          {activeIndex + 1} / {images.length}
        </div>

        {/* Prev */}
        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-4 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Imagem anterior"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>

        {/* Image */}
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-5xl max-h-[80vh] w-full mx-16"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative w-full" style={{ aspectRatio: "16/10" }}>
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-contain"
              sizes="(max-width: 1280px) 90vw, 1200px"
              priority
            />
          </div>
          <div className="text-center mt-4">
            <p className="text-white/80 text-sm font-medium">{img.caption}</p>
          </div>
        </motion.div>

        {/* Next */}
        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-4 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Próxima imagem"
        >
          <ChevronRight className="h-8 w-8" />
        </button>

        {/* Thumbnail strip */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); }}
              className={`relative w-14 h-10 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                i === activeIndex
                  ? "ring-2 ring-ocean opacity-100"
                  : "opacity-50 hover:opacity-75"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="56px"
              />
            </button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const openLightbox = useCallback((i: number) => setLightboxIndex(i), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const goNext = useCallback(() =>
    setLightboxIndex((i) => (i !== null ? (i + 1) % galleryImages.length : 0)), []);
  const goPrev = useCallback(() =>
    setLightboxIndex((i) =>
      i !== null ? (i - 1 + galleryImages.length) % galleryImages.length : 0
    ), []);

  return (
    <section className="py-24 bg-white dark:bg-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-1 w-12 bg-gradient-to-r from-ocean to-seafoam rounded-full" />
            <span className="text-ocean font-semibold text-sm tracking-widest uppercase dark:text-ocean-300">
              Galeria
            </span>
            <div className="h-1 w-12 bg-gradient-to-l from-ocean to-seafoam rounded-full" />
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Momentos{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean to-seafoam">
              Inesquecíveis
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-xl mx-auto">
            Cada remada guarda uma história. Clique nas fotos para explorar nossos
            momentos no mar de Santos.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              className="masonry-item group relative cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              onClick={() => openLightbox(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && openLightbox(i)}
              aria-label={`Abrir foto: ${img.caption}`}
            >
              <div
                className={`relative w-full ${
                  img.aspectRatio === "tall"
                    ? "aspect-[3/4]"
                    : img.aspectRatio === "wide"
                    ? "aspect-[4/3]"
                    : "aspect-square"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/80 via-ocean-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                  <p className="text-white text-sm font-medium">{img.caption}</p>
                  <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                    <ZoomIn className="h-5 w-5 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          activeIndex={lightboxIndex}
          onClose={closeLightbox}
          onNext={goNext}
          onPrev={goPrev}
        />
      )}
    </section>
  );
}
