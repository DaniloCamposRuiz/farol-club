"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Clock, Users, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const WA_BASE = "https://wa.me/5513996700777?text=";

const experiences = [
  {
    emoji: "🚣",
    title: "Aulas de Va'a",
    subtitle: "Do Iniciante ao Avançado",
    description:
      "Aprenda a arte da canoa havaiana com o instrutor Dan. Aulas semanais com todos os equipamentos incluídos, metodologia progressiva e ambiente acolhedor para todas as idades e condicionamentos.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=85&auto=format&fit=crop",
    imageAlt: "Aula de canoa havaiana nas águas de Santos",
    price: "A partir de R$90",
    details: [
      { icon: Clock, text: "1h a 1h30 por aula" },
      { icon: Users, text: "Grupos reduzidos" },
      { icon: Star, text: "Equipamentos inclusos" },
    ],
    badge: "Mais popular",
    badgeColor: "default" as const,
    wa: WA_BASE + encodeURIComponent("Olá! Gostaria de saber mais sobre as Aulas de Va'a."),
    accent: "ocean",
    gradient: "from-ocean-500/20 to-ocean-700/20",
    border: "border-ocean/20 hover:border-ocean/50",
  },
  {
    emoji: "🌅",
    title: "Passeios e Remadas",
    subtitle: "Guiados pelo Mar de Santos",
    description:
      "Explore as belezas de Santos de uma perspectiva única: o mar! Roteiros que incluem a Ilha das Palmas, a orla histórica e pontos exclusivos acessíveis somente de canoa.",
    image:
      "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=600&q=85&auto=format&fit=crop",
    imageAlt: "Passeio guiado de canoa ao pôr do sol em Santos",
    price: "R$100 por pessoa",
    details: [
      { icon: Clock, text: "1h30 a 2h30" },
      { icon: Users, text: "Grupos de até 8 pessoas" },
      { icon: Star, text: "Roteiros exclusivos" },
    ],
    badge: "Pet Friendly 🐾",
    badgeColor: "seafoam" as const,
    wa: WA_BASE + encodeURIComponent("Olá! Gostaria de agendar um Passeio de Canoa em Santos."),
    accent: "sand",
    gradient: "from-sand-400/20 to-sand-600/20",
    border: "border-sand/20 hover:border-sand/50",
  },
  {
    emoji: "🎉",
    title: "Eventos Especiais",
    subtitle: "Luau, Corporativo & Comemorações",
    description:
      "Crie memórias inesquecíveis com experiências únicas no mar: Luau Paddle ao pôr do sol, team building corporativo, aniversários e celebrações privadas com toda a estrutura do Farol.",
    image:
      "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=600&q=85&auto=format&fit=crop",
    imageAlt: "Evento especial de canoa havaiana ao pôr do sol em Santos",
    price: "Sob consulta",
    details: [
      { icon: Clock, text: "Duração personalizada" },
      { icon: Users, text: "Grupos privados" },
      { icon: Star, text: "Experiência completa" },
    ],
    badge: "Premium",
    badgeColor: "secondary" as const,
    wa: WA_BASE + encodeURIComponent("Olá! Gostaria de consultar sobre Eventos Especiais no Farol Va'a Club."),
    accent: "seafoam",
    gradient: "from-seafoam-400/20 to-seafoam-600/20",
    border: "border-seafoam/20 hover:border-seafoam/50",
  },
];

export default function Experiences() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-offwhite dark:bg-gray-950 relative overflow-hidden">
      {/* Decorative wave top */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 0C360 60 720 0 1080 40C1260 60 1380 20 1440 0V60H0V0Z"
            className="fill-white dark:fill-gray-900" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-1 w-12 bg-gradient-to-r from-ocean to-seafoam rounded-full" />
            <span className="text-ocean font-semibold text-sm tracking-widest uppercase dark:text-ocean-300">
              O Que Oferecemos
            </span>
            <div className="h-1 w-12 bg-gradient-to-l from-ocean to-seafoam rounded-full" />
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Nossas{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean to-seafoam">
              Experiências
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Cada remada é única. Escolha a experiência que combina com você e
            venha descobrir o mar de Santos de um jeito especial.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`group bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border ${exp.border}`}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={exp.image}
                  alt={exp.imageAlt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${exp.gradient}`} />
                <div className="absolute top-4 left-4">
                  <Badge variant={exp.badgeColor} className="text-xs font-semibold">
                    {exp.badge}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 text-4xl">{exp.emoji}</div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-1">
                  <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    {exp.subtitle}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {exp.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-5">
                  {exp.description}
                </p>

                {/* Details */}
                <div className="space-y-2 mb-6">
                  {exp.details.map((detail) => (
                    <div key={detail.text} className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <detail.icon className="h-4 w-4 text-ocean flex-shrink-0" />
                      <span>{detail.text}</span>
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div>
                    <div className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wide">Valor</div>
                    <div className="font-heading font-bold text-ocean dark:text-ocean-300 text-base">
                      {exp.price}
                    </div>
                  </div>
                  <Button
                    asChild
                    size="sm"
                    className="bg-green-500 hover:bg-green-600 text-white gap-1.5"
                  >
                    <a href={exp.wa} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4" />
                      Saber mais
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Não encontrou o que procura? Fale com a gente!
          </p>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-ocean text-ocean hover:bg-ocean hover:text-white gap-2"
          >
            <a
              href={WA_BASE + encodeURIComponent("Olá! Gostaria de saber mais sobre o Farol Va'a Club.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-5 w-5" />
              Consultar no WhatsApp
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
