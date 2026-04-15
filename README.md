# Farol Va'a Club — Website

Website oficial do **Farol Va'a Club**, escola de canoa havaiana em Santos, SP, Brasil.

Instrutor: **Daniel "Dan" Campos Ruiz**  
Instagram: [@farolclub](https://instagram.com/farolclub)  
WhatsApp: [(13) 99670-0777](https://wa.me/5513996700777)

---

## Stack

- **Next.js 14** — App Router, TypeScript
- **Tailwind CSS** — utility-first styling com design tokens customizados
- **shadcn/ui** — componentes acessíveis (Button, Card, Badge, Input, Select, Textarea)
- **Framer Motion** — animações e parallax scroll
- **React Hook Form + Zod** — validação do formulário de contato
- **EmailJS** — envio de formulário sem backend
- **next/image** — imagens otimizadas (Unsplash placeholders)
- **Google Fonts** — Inter (body) + Sora (headings)

---

## Instalação e Uso

### 1. Pré-requisitos

- Node.js 18+ ([nodejs.org](https://nodejs.org))
- npm 9+

### 2. Instalar dependências

```bash
cd farol-vaa-club
npm install
```

### 3. Configurar variáveis de ambiente

Copie o arquivo de exemplo e preencha com suas chaves EmailJS:

```bash
cp .env.local.example .env.local
```

Edite `.env.local`:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id_here
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
```

### 4. Rodar em modo desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

### 5. Build de produção

```bash
npm run build
npm start
```

---

## Configuração do EmailJS

O formulário de contato usa [EmailJS](https://www.emailjs.com/) — **sem backend**, totalmente client-side.

### Passo a Passo

1. **Criar conta** em [emailjs.com](https://www.emailjs.com/)

2. **Criar Service** (Gmail, Outlook, etc.)
   - Vá em **Email Services** → **Add New Service**
   - Anote o **Service ID** → `NEXT_PUBLIC_EMAILJS_SERVICE_ID`

3. **Criar Template**
   - Vá em **Email Templates** → **Create New Template**
   - Use estas variáveis no template:
     ```
     De: {{from_name}} <{{from_email}}>
     Telefone: {{phone}}
     Experiência: {{experience_type}}
     Data preferida: {{preferred_date}}
     Mensagem: {{message}}
     ```
   - Anote o **Template ID** → `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`

4. **Obter Public Key**
   - Vá em **Account** → **General**
   - Copie a **Public Key** → `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

5. Cole os valores no `.env.local`

---

## Deploy no Vercel

### Opção 1: Via GitHub (recomendado)

1. Faça push do projeto para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Configure as **Environment Variables** no painel Vercel:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
4. Clique **Deploy** — pronto!

### Opção 2: Via CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

Adicione as variáveis quando solicitado ou via `vercel env add`.

---

## Personalização

### Cores (tailwind.config.ts)
```ts
ocean:   "#0077B6"  // Azul oceano
sand:    "#F4A261"  // Areia dourada
seafoam: "#52B788"  // Verde mar
```

### Imagens
As imagens atuais são placeholders do Unsplash. Para usar fotos reais:
1. Faça upload das fotos para seu domínio ou CDN
2. Substitua as URLs `images.unsplash.com` nos componentes:
   - `Hero.tsx` — foto de fundo
   - `About.tsx` — foto do instrutor
   - `Experiences.tsx` — fotos dos cards
   - `Gallery.tsx` — 9 fotos da galeria

### Textos
Edite os textos diretamente em cada componente em `components/`.

### WhatsApp / Contatos
Atualize `WHATSAPP_URL` e `WA_BASE` nos componentes para alterar o número.

---

## Estrutura de Arquivos

```
farol-vaa-club/
├── app/
│   ├── layout.tsx      ← Fontes, SEO, JSON-LD
│   ├── page.tsx        ← Composição das seções
│   ├── globals.css     ← Estilos globais + Tailwind
│   ├── sitemap.ts      ← Sitemap automático
│   └── robots.ts       ← robots.txt
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Experiences.tsx
│   ├── Differentials.tsx
│   ├── Gallery.tsx
│   ├── Schedule.tsx
│   ├── Testimonials.tsx
│   ├── ContactForm.tsx
│   ├── Footer.tsx
│   └── ui/             ← shadcn/ui components
├── lib/
│   └── utils.ts        ← cn() helper
├── public/
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Licença

Propriedade do Farol Va'a Club. Todos os direitos reservados.
