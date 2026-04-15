"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Heart, Award, Users, Waves } from "lucide-react";

interface CounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function AnimatedCounter({ target, suffix = "", prefix = "", duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    const start = 0;
    const end = target;
    const totalFrames = Math.round(duration * 60);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(start + (end - start) * eased));

      if (frame >= totalFrames) {
        clearInterval(counter);
        setCount(end);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

const stats = [
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Alunos formados",
    color: "text-ocean",
    bg: "bg-ocean/10",
  },
  {
    icon: Award,
    value: 5,
    suffix: " anos",
    label: "De experiência",
    color: "text-sand",
    bg: "bg-sand/10",
  },
  {
    icon: Heart,
    value: 100,
    suffix: "%",
    label: "Pet Friendly",
    color: "text-seafoam",
    bg: "bg-seafoam/10",
  },
  {
    icon: Waves,
    value: 0,
    suffix: "",
    label: "Todas as idades",
    color: "text-ocean",
    bg: "bg-ocean/10",
    custom: "∞",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-ocean/5 blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-sand/10 blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-ocean/20 aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=85&auto=format&fit=crop"
                alt="Instrutor Dan Campos Ruiz praticando canoa havaiana nas águas de Santos"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/50 via-transparent to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-xl shadow-ocean/10 border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-ocean/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-ocean" />
                </div>
                <div>
                  <div className="font-heading font-bold text-gray-900 dark:text-white text-sm">
                    Instrutor Certificado
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Dan Campos Ruiz
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Second floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="absolute -top-6 -left-6 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl shadow-ocean/10 border border-gray-100 dark:border-gray-700"
            >
              <div className="text-2xl mb-1">🐾</div>
              <div className="font-heading font-bold text-ocean text-sm">Pet Friendly</div>
              <div className="text-xs text-gray-500">Traga seu pet!</div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-1 w-12 bg-gradient-to-r from-ocean to-seafoam rounded-full" />
              <span className="text-ocean font-semibold text-sm tracking-widest uppercase dark:text-ocean-300">
                Nossa História
              </span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Sobre o{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean to-seafoam">
                Farol Va'a
              </span>
            </h2>

            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              <p className="text-lg">
                O <strong className="text-gray-900 dark:text-white">Farol Va'a Club</strong> nasceu
                da paixão de <strong className="text-ocean dark:text-ocean-300">Dan Campos Ruiz</strong>{" "}
                pelo mar de Santos e pela cultura havaiana da canoa. Com mais de 5 anos remando pelas
                águas santistas, Dan transformou sua experiência em uma escola acolhedora e
                transformadora.
              </p>

              <p>
                Nossa missão vai além do esporte: queremos conectar pessoas à natureza, promover
                saúde física e mental, e construir uma comunidade vibrante ao redor do oceano.
                Seja você iniciante ou experiente, aqui você encontra o seu lugar.
              </p>

              <p>
                Acreditamos que o mar é para todos — crianças, adultos, idosos e até seus pets!
                Cada remada é uma nova descoberta, cada aula é um passo rumo a uma vida mais
                equilibrada e plena.
              </p>

              <div className="flex items-center gap-2 pt-2">
                <div className="flex -space-x-2">
                  {[
                    "photo-1507003211169-0a1dd7228f2d",
                    "photo-1494790108377-be9c29b29330",
                    "photo-1534528741775-53994a69daeb",
                  ].map((id, i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full border-2 border-white dark:border-gray-800 overflow-hidden relative"
                    >
                      <Image
                        src={`https://images.unsplash.com/${id}?w=72&q=80&fit=crop`}
                        alt={`Aluno ${i + 1} do Farol Va'a Club`}
                        fill
                        className="object-cover"
                        sizes="36px"
                      />
                    </div>
                  ))}
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                  <strong className="text-gray-900 dark:text-white">500+</strong> alunos já
                  descobriram o mar de canoa
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className={`${stat.bg} rounded-2xl p-4 flex items-center gap-3`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm`}
                  >
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div>
                    <div className={`font-heading font-bold text-xl ${stat.color}`}>
                      {stat.custom ? (
                        stat.custom
                      ) : (
                        <AnimatedCounter
                          target={stat.value}
                          suffix={stat.suffix}
                        />
                      )}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
