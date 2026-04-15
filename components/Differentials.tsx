"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Users,
  Heart,
  Shield,
  Package,
  Leaf,
  Brain,
} from "lucide-react";

const differentials = [
  {
    icon: Users,
    title: "Para Todas as Idades",
    description:
      "Crianças, adultos e idosos são bem-vindos. Nossa metodologia se adapta ao ritmo e condicionamento de cada aluno.",
    color: "text-ocean",
    bg: "bg-ocean/10 dark:bg-ocean/20",
    border: "border-ocean/20",
    delay: 0,
  },
  {
    icon: Heart,
    title: "Pet Friendly",
    description:
      "Traga seu pet! Somos um dos únicos clubes de Va'a em Santos que permite animais de estimação nas aulas e passeios.",
    color: "text-sand",
    bg: "bg-sand/10 dark:bg-sand/20",
    border: "border-sand/20",
    delay: 0.1,
  },
  {
    icon: Shield,
    title: "Instrutores Certificados",
    description:
      "Equipe com formação e experiência comprovada. Segurança e qualidade técnica garantidas em cada remada.",
    color: "text-seafoam",
    bg: "bg-seafoam/10 dark:bg-seafoam/20",
    border: "border-seafoam/20",
    delay: 0.2,
  },
  {
    icon: Package,
    title: "Equipamentos Inclusos",
    description:
      "Não precisa trazer nada! Canoas, remos, coletes e todos os equipamentos de segurança são fornecidos pelo clube.",
    color: "text-ocean",
    bg: "bg-ocean/10 dark:bg-ocean/20",
    border: "border-ocean/20",
    delay: 0.3,
  },
  {
    icon: Leaf,
    title: "Contato com a Natureza",
    description:
      "Cada remada é uma imersão no ecossistema marinho de Santos. Uma experiência que reconecta você ao ritmo do oceano.",
    color: "text-seafoam",
    bg: "bg-seafoam/10 dark:bg-seafoam/20",
    border: "border-seafoam/20",
    delay: 0.4,
  },
  {
    icon: Brain,
    title: "Saúde Física e Mental",
    description:
      "A canoa havaiana fortalece musculatura, melhora o equilíbrio, reduz o estresse e promove bem-estar duradouro.",
    color: "text-sand",
    bg: "bg-sand/10 dark:bg-sand/20",
    border: "border-sand/20",
    delay: 0.5,
  },
];

export default function Differentials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-ocean-900 to-ocean-800">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="wave-pattern" x="0" y="0" width="80" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 20 Q20 0 40 20 Q60 40 80 20" stroke="white" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#wave-pattern)" />
        </svg>
      </div>

      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 30C360 60 720 0 1080 30C1260 50 1380 10 1440 0V60H0V30Z"
            className="fill-offwhite dark:fill-gray-950" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-1 w-12 bg-gradient-to-r from-sand to-seafoam rounded-full" />
            <span className="text-sand font-semibold text-sm tracking-widest uppercase">
              Por Que Nos Escolher
            </span>
            <div className="h-1 w-12 bg-gradient-to-l from-sand to-seafoam rounded-full" />
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Nossos{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sand to-seafoam">
              Diferenciais
            </span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            O Farol Va'a Club é mais que um clube de esporte — é uma comunidade
            comprometida com sua qualidade de vida e bem-estar.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentials.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: item.delay }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`${item.bg} border ${item.border} rounded-2xl p-6 backdrop-blur-sm group cursor-default`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                  <item.icon className={`h-6 w-6 ${item.color}`} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-white/20"
        >
          {[
            { value: "98%", label: "Satisfação dos alunos", emoji: "⭐" },
            { value: "0", label: "Ocorrências de segurança", emoji: "🛡️", suffix: " acidentes" },
            { value: "12+", label: "Roteiros exclusivos", emoji: "🗺️" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl mb-1">{stat.emoji}</div>
              <div className="font-heading font-bold text-white text-3xl md:text-4xl">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-white/60 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 20C360 0 720 60 1080 20C1260 0 1380 50 1440 60V60H0V20Z"
            className="fill-white dark:fill-gray-900" />
        </svg>
      </div>
    </section>
  );
}
