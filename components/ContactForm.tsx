"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Instagram, MapPin, Phone, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// EmailJS configuration — replace with your actual IDs
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";

const WA_URL = "https://wa.me/5513996700777?text=";
const IG_URL = "https://www.instagram.com/farolclub";

const formSchema = z.object({
  nome: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  telefone: z.string().min(14, "Telefone inválido — use (XX) XXXXX-XXXX"),
  tipoExperiencia: z.string({ required_error: "Selecione um tipo de experiência" }),
  dataPreferida: z.string().min(1, "Informe uma data preferida"),
  mensagem: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
});

type FormValues = z.infer<typeof formSchema>;

function phoneMask(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 10) {
    return digits
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }
  return digits
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormValues) => {
    setStatus("loading");
    try {
      // Dynamically import EmailJS to avoid SSR issues
      const emailjs = await import("@emailjs/browser");
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: data.nome,
          from_email: data.email,
          phone: data.telefone,
          experience_type: data.tipoExperiencia,
          preferred_date: data.dataPreferida,
          message: data.mensagem,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="py-24 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-ocean/5 blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-seafoam/5 blur-3xl translate-y-1/2 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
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
              Fale Conosco
            </span>
            <div className="h-1 w-12 bg-gradient-to-l from-ocean to-seafoam rounded-full" />
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Entre em{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean to-seafoam">
              Contato
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Pronto para remar? Envie uma mensagem e entraremos em contato para
            agendar sua primeira experiência no mar de Santos.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="bg-offwhite dark:bg-gray-800/50 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-gray-700">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-seafoam/20 flex items-center justify-center mb-4">
                    <CheckCircle className="h-10 w-10 text-seafoam" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Mensagem Enviada!
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Obrigado pelo contato! Retornaremos em breve via WhatsApp ou e-mail.
                  </p>
                  <Button onClick={() => setStatus("idle")} variant="outline">
                    Enviar outra mensagem
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <div className="space-y-5">
                    {/* Nome & Email */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Nome completo *
                        </label>
                        <Input
                          placeholder="Seu nome"
                          {...register("nome")}
                          className={errors.nome ? "border-red-400 focus-visible:ring-red-400" : ""}
                          aria-describedby={errors.nome ? "nome-error" : undefined}
                        />
                        {errors.nome && (
                          <p id="nome-error" className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            {errors.nome.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          E-mail *
                        </label>
                        <Input
                          type="email"
                          placeholder="seu@email.com"
                          {...register("email")}
                          className={errors.email ? "border-red-400 focus-visible:ring-red-400" : ""}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Telefone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Telefone / WhatsApp *
                      </label>
                      <Input
                        placeholder="(13) 99999-9999"
                        {...register("telefone")}
                        onChange={(e) => {
                          const masked = phoneMask(e.target.value);
                          setValue("telefone", masked, { shouldValidate: true });
                        }}
                        value={watch("telefone") || ""}
                        className={errors.telefone ? "border-red-400 focus-visible:ring-red-400" : ""}
                      />
                      {errors.telefone && (
                        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" />
                          {errors.telefone.message}
                        </p>
                      )}
                    </div>

                    {/* Tipo de experiência & Data */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Tipo de experiência *
                        </label>
                        <Select
                          onValueChange={(val) =>
                            setValue("tipoExperiencia", val, { shouldValidate: true })
                          }
                        >
                          <SelectTrigger
                            className={errors.tipoExperiencia ? "border-red-400" : ""}
                            aria-label="Selecione o tipo de experiência"
                          >
                            <SelectValue placeholder="Selecione..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="aula-avulsa">🚣 Aula Avulsa</SelectItem>
                            <SelectItem value="pacote-mensal">📅 Pacote Mensal</SelectItem>
                            <SelectItem value="passeio-guiado">🌅 Passeio Guiado</SelectItem>
                            <SelectItem value="evento-especial">🎉 Evento Especial</SelectItem>
                            <SelectItem value="outro">❓ Outro / Dúvida</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.tipoExperiencia && (
                          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            {errors.tipoExperiencia.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Data preferida *
                        </label>
                        <Input
                          type="date"
                          {...register("dataPreferida")}
                          min={new Date().toISOString().split("T")[0]}
                          className={errors.dataPreferida ? "border-red-400 focus-visible:ring-red-400" : ""}
                        />
                        {errors.dataPreferida && (
                          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            {errors.dataPreferida.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Mensagem */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Mensagem *
                      </label>
                      <Textarea
                        placeholder="Conte um pouco sobre você, sua experiência com esportes aquáticos e o que está procurando..."
                        rows={4}
                        {...register("mensagem")}
                        className={errors.mensagem ? "border-red-400 focus-visible:ring-red-400" : ""}
                      />
                      {errors.mensagem && (
                        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" />
                          {errors.mensagem.message}
                        </p>
                      )}
                    </div>

                    {/* Error banner */}
                    {status === "error" && (
                      <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm">
                        <AlertCircle className="h-5 w-5 flex-shrink-0" />
                        Erro ao enviar. Tente via WhatsApp abaixo ou tente novamente.
                      </div>
                    )}

                    {/* Submit */}
                    <Button
                      type="submit"
                      size="lg"
                      disabled={status === "loading"}
                      className="w-full bg-ocean hover:bg-ocean-600 text-white gap-2"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5" />
                          Enviar Mensagem
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact cards */}
            <div className="space-y-4">
              <a
                href={WA_URL + encodeURIComponent("Olá! Vim pelo site e gostaria de saber mais sobre o Farol Va'a Club.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-2xl hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-heading font-bold text-gray-900 dark:text-white text-sm">
                    WhatsApp
                  </div>
                  <div className="text-green-600 dark:text-green-400 font-medium">
                    (13) 99670-0777
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Resposta rápida!</div>
                </div>
              </a>

              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-pink-50 dark:bg-pink-900/20 border border-pink-200 dark:border-pink-800 rounded-2xl hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Instagram className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-heading font-bold text-gray-900 dark:text-white text-sm">
                    Instagram
                  </div>
                  <div className="text-pink-600 dark:text-pink-400 font-medium">
                    @farolclub
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Fotos e novidades</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 bg-ocean/5 dark:bg-ocean/10 border border-ocean/20 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-ocean/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-ocean dark:text-ocean-300" />
                </div>
                <div>
                  <div className="font-heading font-bold text-gray-900 dark:text-white text-sm">
                    Localização
                  </div>
                  <div className="text-ocean dark:text-ocean-300 font-medium text-sm">
                    Av. Cel. Joaquim Montenegro, 34
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Aparecida, Santos — SP 11035-000
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <div className="font-heading font-bold text-gray-900 dark:text-white text-sm">
                    Horário de Atendimento
                  </div>
                  <div className="text-gray-700 dark:text-gray-300 text-sm">
                    Seg–Sex: 06:00–20:00
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Sáb–Dom: 06:00–18:00
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3645.7845!2d-46.3322!3d-23.9618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce0369d2b7a5c5%3A0x6a3c234b9a9dfb37!2sAv.%20Cel.%20Joaquim%20Montenegro%2C%2034%20-%20Aparecida%2C%20Santos%20-%20SP%2C%2011035-000!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="240"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização do Farol Va'a Club em Santos, SP"
                aria-label="Mapa mostrando a localização do Farol Va'a Club em Santos"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
