"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const WHATSAPP_URL =
  "https://wa.me/5513996700777?text=Olá!%20Gostaria%20de%20agendar%20uma%20remada%20no%20Farol%20Va'a%20Club.";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleScrollToExperiences = () => {
    const el = document.getElementById("experiencias");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <Image
          src="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1920&q=85&auto=format&fit=crop"
          alt="Mar dourado ao pôr do sol em Santos - cenário para remadas de canoa havaiana"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-900/60 via-ocean-800/50 to-ocean-900/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-900/40 via-transparent to-ocean-900/40" />
      </motion.div>

      {/* Floating Pet Friendly Badge */}
      <motion.div
        className="absolute top-24 right-6 md:top-28 md:right-12 z-20"
        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 150 }}
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Badge
            variant="glass"
            className="text-sm px-4 py-2 text-white font-semibold shadow-lg"
          >
            🐾 Pet Friendly
          </Badge>
        </motion.div>
      </motion.div>

      {/* Hero Content */}
      <motion.div
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto"
        style={{ opacity }}
      >
        {/* Pre-title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-12 bg-sand/60" />
          <span className="text-sand font-semibold text-sm tracking-widest uppercase">
            Santos, SP, Brasil
          </span>
          <div className="h-px w-12 bg-sand/60" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6"
        >
          Descubra{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sand to-sand-300">
            Santos
          </span>
          <br />
          de Canoa
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg sm:text-xl md:text-2xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Aulas, Passeios e Experiências Únicas{" "}
          <span className="text-seafoam font-semibold">no Mar de Santos</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            asChild
            size="xl"
            className="bg-green-500 hover:bg-green-600 text-white shadow-2xl shadow-green-500/30 gap-3 w-full sm:w-auto"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar remada pelo WhatsApp"
            >
              <MessageCircle className="h-5 w-5" />
              Agendar Agora
            </a>
          </Button>

          <Button
            variant="outline"
            size="xl"
            onClick={handleScrollToExperiences}
            className="border-white/50 text-white hover:bg-white/10 hover:border-white w-full sm:w-auto backdrop-blur-sm"
          >
            Conhecer as Experiências
          </Button>
        </motion.div>

        {/* Stats mini bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex items-center justify-center gap-8 mt-16 text-white/70"
        >
          {[
            { value: "500+", label: "Alunos" },
            { value: "5 anos", label: "Experiência" },
            { value: "⭐⭐⭐⭐⭐", label: "Avaliações" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading font-bold text-white text-xl">
                {stat.value}
              </div>
              <div className="text-xs tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={handleScrollToExperiences}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 text-white/70 hover:text-white transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-label="Rolar para baixo"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-8 w-8" />
        </motion.div>
      </motion.button>

      {/* SVG Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z"
            className="fill-offwhite dark:fill-gray-950"
          />
        </svg>
      </div>
    </div>
  );
}
