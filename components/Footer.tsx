import { MessageCircle, Instagram, MapPin, Phone, Heart } from "lucide-react";

const WA_URL = "https://wa.me/5513996700777?text=";
const IG_URL = "https://www.instagram.com/farolclub";

const quickLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre Nós" },
  { href: "#experiencias", label: "Experiências" },
  { href: "#galeria", label: "Galeria" },
  { href: "#agenda", label: "Agenda e Preços" },
  { href: "#contato", label: "Contato" },
];

const experiences = [
  { href: "#agenda", label: "Aula Avulsa — R$90" },
  { href: "#agenda", label: "Pacote Mensal — R$320" },
  { href: "#agenda", label: "Passeio Guiado — R$100" },
  { href: "#agenda", label: "Evento Especial" },
];

function FooterLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="44"
        height="44"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Farol Va'a Club"
      >
        <rect x="17" y="28" width="6" height="8" rx="1" fill="#52B788" />
        <path d="M15 16 L25 16 L23 28 L17 28 Z" fill="#52B788" />
        <rect x="15.5" y="19" width="9" height="2.5" fill="white" opacity="0.4" />
        <rect x="16.5" y="23" width="7" height="2.5" fill="white" opacity="0.4" />
        <rect x="16" y="11" width="8" height="5" rx="1" fill="#52B788" />
        <rect x="18.5" y="8" width="3" height="3" rx="0.5" fill="#F4A261" />
        <line x1="20" y1="8" x2="20" y2="5" stroke="#F4A261" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="8" x2="23" y2="6" stroke="#F4A261" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <line x1="20" y1="8" x2="17" y2="6" stroke="#F4A261" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <path d="M6 34 Q10 30 14 26 Q18 22 22 18 Q26 14 30 10" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
        <ellipse cx="30.5" cy="9.5" rx="3.5" ry="2" transform="rotate(-45 30.5 9.5)" fill="white" opacity="0.8" />
        <ellipse cx="5.5" cy="34.5" rx="3.5" ry="2" transform="rotate(-45 5.5 34.5)" fill="white" opacity="0.8" />
      </svg>
      <div>
        <div className="font-heading font-bold text-xl leading-tight text-white">FAROL</div>
        <div className="font-heading text-sm font-semibold text-seafoam leading-tight tracking-wider">
          VA'A CLUB
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ocean-900 dark:bg-gray-950 text-white">
      {/* Wave top */}
      <div className="bg-white dark:bg-gray-900">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0C360 60 720 0 1080 40C1260 60 1380 10 1440 0V60H0V0Z"
            className="fill-ocean-900 dark:fill-gray-950"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <FooterLogo />
            <p className="mt-5 text-white/70 text-sm leading-relaxed max-w-sm">
              O Farol Va'a Club é a sua escola de canoa havaiana em Santos, SP.
              Aulas, passeios e eventos únicos no mar — pet friendly, para todas
              as idades, com o instrutor Dan Campos Ruiz.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href={WA_URL + encodeURIComponent("Olá! Vim pelo site do Farol Va'a Club.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 hover:bg-green-500/30 hover:text-green-300 transition-colors text-sm font-medium"
                aria-label="WhatsApp do Farol Va'a Club"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-pink-500/20 border border-pink-500/30 text-pink-400 hover:bg-pink-500/30 hover:text-pink-300 transition-colors text-sm font-medium"
                aria-label="Instagram do Farol Va'a Club"
              >
                <Instagram className="h-4 w-4" />
                @farolclub
              </a>
            </div>

            {/* Contact info */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Phone className="h-4 w-4 text-seafoam flex-shrink-0" />
                <span>(13) 99670-0777</span>
              </div>
              <div className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin className="h-4 w-4 text-seafoam flex-shrink-0 mt-0.5" />
                <span>Av. Cel. Joaquim Montenegro, 34<br />Aparecida, Santos — SP</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading font-bold text-white mb-5 text-base">
              Navegação
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-sand transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h3 className="font-heading font-bold text-white mb-5 text-base">
              Experiências
            </h3>
            <ul className="space-y-3">
              {experiences.map((exp) => (
                <li key={exp.label}>
                  <a
                    href={exp.href}
                    className="text-white/60 hover:text-sand transition-colors text-sm"
                  >
                    {exp.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <h3 className="font-heading font-bold text-white mb-3 text-base">
                Horários
              </h3>
              <div className="space-y-1 text-sm text-white/60">
                <p>Seg, Qua, Sex — 06:00–20:00</p>
                <p>Sáb e Dom — 06:00–18:00</p>
                <p className="text-seafoam font-medium mt-2">🐾 Pet Friendly</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm flex items-center gap-2">
            © 2025 Farol Va'a Club. Todos os direitos reservados.
          </p>
          <p className="text-white/50 text-sm flex items-center gap-1">
            Feito com{" "}
            <Heart className="h-4 w-4 text-red-400 fill-red-400 mx-0.5" />{" "}
            em Santos, SP
          </p>
        </div>
      </div>
    </footer>
  );
}
