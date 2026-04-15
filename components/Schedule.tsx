"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Check, Clock, Calendar, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const WA_BASE = "https://wa.me/5513996700777?text=";

const weeklySchedule = [
  {
    day: "Segunda",
    abbrev: "SEG",
    sessions: [
      { time: "06:00", type: "Aula", level: "Todos os níveis", available: true },
      { time: "18:00", type: "Aula", level: "Iniciantes", available: true },
    ],
  },
  {
    day: "Terça",
    abbrev: "TER",
    sessions: [],
  },
  {
    day: "Quarta",
    abbrev: "QUA",
    sessions: [
      { time: "06:00", type: "Aula", level: "Todos os níveis", available: true },
      { time: "07:30", type: "Aula", level: "Avançado", available: false },
      { time: "18:00", type: "Aula", level: "Todos os níveis", available: true },
    ],
  },
  {
    day: "Quinta",
    abbrev: "QUI",
    sessions: [],
  },
  {
    day: "Sexta",
    abbrev: "SEX",
    sessions: [
      { time: "06:00", type: "Aula", level: "Todos os níveis", available: true },
      { time: "18:00", type: "Passeio", level: "Todos os níveis", available: true },
    ],
  },
  {
    day: "Sábado",
    abbrev: "SAB",
    sessions: [
      { time: "07:00", type: "Passeio", level: "Todos os níveis", available: true },
      { time: "09:00", type: "Aula", level: "Iniciantes", available: true },
    ],
  },
  {
    day: "Domingo",
    abbrev: "DOM",
    sessions: [
      { time: "07:00", type: "Passeio", level: "Todos os níveis", available: true },
    ],
  },
];

const pricingPlans = [
  {
    name: "Aula Avulsa",
    emoji: "🚣",
    price: "R$90",
    period: "por aula",
    description: "Perfeito para experimentar ou aulas únicas sem compromisso.",
    features: [
      "1 aula de 1h a 1h30",
      "Equipamento incluso",
      "Instrutor Dan",
      "Certificado de participação",
    ],
    cta: "Agendar Aula",
    wa: WA_BASE + encodeURIComponent("Olá! Gostaria de agendar uma Aula Avulsa de Va'a — R$90."),
    badge: null,
    highlight: false,
    badgeVariant: "default" as const,
  },
  {
    name: "Pacote Mensal",
    emoji: "📅",
    price: "R$320",
    period: "por mês",
    description: "4 aulas mensais com progressão estruturada e acompanhamento.",
    features: [
      "4 aulas por mês",
      "Equipamento incluso",
      "Acompanhamento de evolução",
      "Acesso à comunidade Farol",
      "1 passeio bônus/mês",
    ],
    cta: "Assinar Pacote",
    wa: WA_BASE + encodeURIComponent("Olá! Gostaria de saber mais sobre o Pacote Mensal — R$320."),
    badge: "Melhor custo-benefício",
    highlight: true,
    badgeVariant: "seafoam" as const,
  },
  {
    name: "Passeio Guiado",
    emoji: "🌅",
    price: "R$100",
    period: "por pessoa",
    description: "Exploração guiada por roteiros exclusivos de Santos e região.",
    features: [
      "1h30 a 2h30 de remada",
      "Roteiros exclusivos",
      "Pet Friendly 🐾",
      "Equipamento incluso",
    ],
    cta: "Agendar Passeio",
    wa: WA_BASE + encodeURIComponent("Olá! Gostaria de agendar um Passeio Guiado — R$100/pessoa."),
    badge: "Pet Friendly",
    highlight: false,
    badgeVariant: "default" as const,
  },
  {
    name: "Evento Especial",
    emoji: "🎉",
    price: "Sob consulta",
    period: "",
    description: "Luau paddle, corporativo, aniversários e celebrações privadas.",
    features: [
      "Experiência personalizada",
      "Grupo privado",
      "Catering opcional",
      "Fotógrafo disponível",
      "Certificados e brindes",
    ],
    cta: "Consultar Evento",
    wa: WA_BASE + encodeURIComponent("Olá! Gostaria de consultar sobre um Evento Especial no Farol Va'a Club."),
    badge: "Premium",
    highlight: false,
    badgeVariant: "secondary" as const,
  },
];

export default function Schedule() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-offwhite dark:bg-gray-950 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Agenda e Valores
            </span>
            <div className="h-1 w-12 bg-gradient-to-l from-ocean to-seafoam rounded-full" />
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Horários e{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean to-seafoam">
              Preços
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Encontre o horário ideal para você e escolha a experiência certa.
            Todos os preços incluem equipamentos.
          </p>
        </motion.div>

        {/* Weekly Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl shadow-ocean/5 p-6 md:p-8 mb-16 border border-gray-100 dark:border-gray-800"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-ocean" />
            </div>
            <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
              Grade Semanal
            </h3>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {weeklySchedule.map((day, i) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
                className="text-center"
              >
                <div
                  className={`text-xs font-bold uppercase tracking-wider mb-2 py-1 rounded-lg ${
                    day.sessions.length > 0
                      ? "text-ocean bg-ocean/10 dark:bg-ocean/20"
                      : "text-gray-400 dark:text-gray-600"
                  }`}
                >
                  {day.abbrev}
                </div>

                <div className="space-y-1.5">
                  {day.sessions.length > 0 ? (
                    day.sessions.map((session, j) => (
                      <div
                        key={j}
                        className={`rounded-lg p-1.5 text-xs ${
                          session.type === "Passeio"
                            ? "bg-sand/20 border border-sand/30 text-sand-700 dark:text-sand-300"
                            : "bg-ocean/10 border border-ocean/20 text-ocean-700 dark:text-ocean-300"
                        }`}
                      >
                        <div className="font-bold">{session.time}</div>
                        <div className="hidden md:block truncate">{session.type}</div>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-gray-300 dark:text-gray-700 py-2">—</div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="w-3 h-3 rounded bg-ocean/30 border border-ocean/40" />
              <span>Aula de Va'a</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="w-3 h-3 rounded bg-sand/30 border border-sand/40" />
              <span>Passeio Guiado</span>
            </div>
            <div className="ml-auto">
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-ocean text-ocean hover:bg-ocean hover:text-white gap-2"
              >
                <a
                  href={WA_BASE + encodeURIComponent("Olá! Gostaria de consultar disponibilidade de horários.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Clock className="h-4 w-4" />
                  Ver disponibilidade
                </a>
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              className={`relative bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-lg flex flex-col border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                plan.highlight
                  ? "border-ocean shadow-ocean/20 ring-2 ring-ocean"
                  : "border-gray-100 dark:border-gray-800"
              }`}
            >
              {plan.highlight && (
                <div className="bg-ocean text-white text-center py-2 text-xs font-bold uppercase tracking-wider">
                  ⭐ Recomendado
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-3xl mb-2">{plan.emoji}</div>
                    <h3 className="font-heading font-bold text-gray-900 dark:text-white text-lg leading-tight">
                      {plan.name}
                    </h3>
                  </div>
                  {plan.badge && (
                    <Badge variant={plan.badgeVariant} className="text-xs flex-shrink-0">
                      {plan.badge}
                    </Badge>
                  )}
                </div>

                {/* Price */}
                <div className="mb-4">
                  <span className="font-heading font-bold text-ocean dark:text-ocean-300 text-3xl">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-gray-400 text-sm ml-1">/{plan.period}</span>
                  )}
                </div>

                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-5">
                  {plan.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <Check className="h-4 w-4 text-seafoam mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  asChild
                  className={`w-full gap-2 ${
                    plan.highlight
                      ? "bg-ocean hover:bg-ocean-600 text-white"
                      : "bg-green-500 hover:bg-green-600 text-white"
                  }`}
                >
                  <a href={plan.wa} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    {plan.cta}
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-400 dark:text-gray-600 text-sm mt-8"
        >
          * Valores sujeitos a alteração. Consulte disponibilidade e condições especiais via WhatsApp.
        </motion.p>
      </div>
    </section>
  );
}
