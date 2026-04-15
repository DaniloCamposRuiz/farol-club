"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ana P.",
    neighborhood: "Gonzaga",
    rating: 5,
    text: "Comecei as aulas sem nenhuma experiência com esportes aquáticos e em poucas semanas já estava remando com confiança. O Dan tem uma paciência incrível e sabe adaptar o ritmo para cada aluno. Minha qualidade de vida melhorou muito!",
    emoji: "🌊",
  },
  {
    name: "Carlos M.",
    neighborhood: "Pompéia",
    rating: 5,
    text: "Levei meu cachorro no passeio e foi a melhor decisão! O Bob amou a experiência e eu nunca tinha visto Santos de um ângulo tão bonito. O Dan conhece cada canto do litoral e conta histórias incríveis durante o percurso.",
    emoji: "🐕",
  },
  {
    name: "Fernanda S.",
    neighborhood: "Embaré",
    rating: 5,
    text: "Organizei um evento de aniversário surpresa para meu marido no Farol Va'a Club. Foi simplesmente mágico! O pôr do sol, as canoas, a equipe super atenciosa... Todo mundo ainda fala sobre aquela tarde. 100% recomendo para eventos especiais.",
    emoji: "🎉",
  },
  {
    name: "Roberto L.",
    neighborhood: "Boqueirão",
    rating: 5,
    text: "Sou médico e indico as aulas de Va'a para meus pacientes que precisam de atividade física de baixo impacto. O esporte trabalha todo o corpo, melhora o equilíbrio e é excelente para a saúde mental. Dan é um profissional excepcional.",
    emoji: "💪",
  },
  {
    name: "Juliana T.",
    neighborhood: "Ponta da Praia",
    rating: 5,
    text: "Nossa equipe da empresa fez um team building com o Farol Va'a Club e foi transformador. Saímos com muito mais união e confiança. O Dan soube conduzir todo o grupo com segurança e bom humor. Já estamos planejando repetir!",
    emoji: "🏢",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating
              ? "text-sand fill-sand"
              : "text-gray-300 dark:text-gray-600"
          }`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const goNext = useCallback(() => {
    setActiveIndex((i) => (i + 1) % testimonials.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(goNext, 5000);
    return () => clearInterval(interval);
  }, [isPaused, goNext]);

  return (
    <section className="py-24 bg-gradient-to-b from-white to-offwhite dark:from-gray-900 dark:to-gray-950 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 text-ocean/5 dark:text-ocean/10">
        <Quote className="h-48 w-48" />
      </div>
      <div className="absolute bottom-20 right-10 text-sand/5 dark:text-sand/10 rotate-180">
        <Quote className="h-32 w-32" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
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
              Depoimentos
            </span>
            <div className="h-1 w-12 bg-gradient-to-l from-ocean to-seafoam rounded-full" />
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            O Que Dizem{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean to-seafoam">
              Nossos Alunos
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-xl mx-auto">
            Mais de 500 santistas já viveram a experiência Farol Va'a Club.
            Veja o que eles dizem.
          </p>
        </motion.div>

        {/* Main carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Card */}
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl shadow-ocean/10 border border-gray-100 dark:border-gray-800 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="p-8 md:p-12"
              >
                {/* Quote icon */}
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-ocean/10 dark:bg-ocean/20 flex items-center justify-center text-3xl">
                      {testimonials[activeIndex].emoji}
                    </div>
                  </div>

                  <div className="flex-1">
                    <StarRating rating={testimonials[activeIndex].rating} />
                    <blockquote className="mt-4 text-gray-700 dark:text-gray-300 text-lg leading-relaxed italic">
                      &ldquo;{testimonials[activeIndex].text}&rdquo;
                    </blockquote>

                    <div className="mt-6 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-ocean to-seafoam flex items-center justify-center text-white font-bold text-lg">
                        {testimonials[activeIndex].name[0]}
                      </div>
                      <div>
                        <div className="font-heading font-bold text-gray-900 dark:text-white">
                          {testimonials[activeIndex].name}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          📍 {testimonials[activeIndex].neighborhood}, Santos
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={goPrev}
              className="p-3 rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-ocean hover:text-ocean hover:bg-ocean/5 transition-all"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-8 h-3 bg-ocean"
                      : "w-3 h-3 bg-gray-300 dark:bg-gray-600 hover:bg-ocean/50"
                  }`}
                  aria-label={`Ir para depoimento ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              className="p-3 rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-ocean hover:text-ocean hover:bg-ocean/5 transition-all"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Mini testimonial cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="grid grid-cols-3 md:grid-cols-5 gap-3 mt-12"
        >
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`p-3 rounded-2xl text-center transition-all duration-200 border ${
                i === activeIndex
                  ? "border-ocean bg-ocean/10 dark:bg-ocean/20 shadow-sm"
                  : "border-gray-100 dark:border-gray-800 hover:border-ocean/30 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <div className="text-2xl mb-1">{t.emoji}</div>
              <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 truncate">
                {t.name}
              </div>
              <div className="text-xs text-gray-400 truncate">{t.neighborhood}</div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
