import data from "@/data/work.json"

export type Lang = "pt-BR" | "en"
type Copy = {
  kind: string
  summary: string
  query: string
  answer: string
  built: string[]
  faq: { q: string; a: string }[]
}
export type WorkProject = {
  slug: string
  name: string
  url: string
  sector: keyof typeof data.sectors
  featured: boolean
  accent: string
  stack: string[]
  pt: Copy
  en: Copy
}

export const BASE_URL = "https://andre-almeida.online"
export const projects = data.projects as WorkProject[]
export const sectors = data.sectors

export const copyOf = (p: WorkProject, lang: Lang) => (lang === "en" ? p.en : p.pt)
export const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "")
export const shot = (slug: string, variant: "d" | "m" = "d") => `/work/${slug}${variant === "m" ? "-m" : ""}.webp`
export const caseUrl = (slug: string, lang: Lang) => `/${lang}/portfolio/${slug}`
export const findProject = (slug: string) => projects.find(p => p.slug === slug)
export const featuredProjects = projects.filter(p => p.featured)

/** Capacidades provadas por projetos no ar — o "se fiz isso, faço o seu". */
export const capabilities: { id: string; pt: [string, string]; en: [string, string]; proof: string[] }[] = [
  { id: "saas", pt: ["SaaS com assinatura", "Produto com login, painel, planos e cobrança recorrente."], en: ["Subscription SaaS", "Products with login, dashboard, plans and recurring billing."], proof: ["atenza", "flownexa", "novamail", "nexacloud"] },
  { id: "ia", pt: ["Agentes de IA", "IA que atende, qualifica, responde e gera conteúdo."], en: ["AI agents", "AI that answers, qualifies, replies and creates."], proof: ["atenza", "flownexa", "caa-neuro", "nova-ai-studio", "naidioma"] },
  { id: "loja", pt: ["Lojas e produtos digitais", "Checkout com Pix e cartão, entrega automática e área do cliente."], en: ["Stores & digital products", "Pix and card checkout, automatic delivery and customer area."], proof: ["amb-boutique", "trilha-aprova", "brinqueteando", "colecao-margareth", "universotea"] },
  { id: "auto", pt: ["Automação de WhatsApp e Instagram", "Conversas automáticas pelas APIs oficiais."], en: ["WhatsApp & Instagram automation", "Automated conversations through official APIs."], proof: ["atenza", "flownexa"] },
  { id: "infra", pt: ["Infraestrutura e e-mail em escala", "Hospedagem, deploy automático e envio de e-mails em massa."], en: ["Infrastructure & email at scale", "Hosting, automatic deploys and bulk email sending."], proof: ["nexacloud", "novamail"] },
  { id: "seo", pt: ["SEO local e GEO", "Páginas que aparecem no Google e nas respostas das IAs."], en: ["Local SEO & GEO", "Pages that show up on Google and in AI answers."], proof: ["tudo-sume", "thony-oliveira-imoveis", "verotask", "trilha-aprova"] },
  { id: "autor", pt: ["Sites de autores e especialistas", "Livros, eBooks e serviços apresentados com narrativa."], en: ["Author & expert sites", "Books, eBooks and services presented with narrative."], proof: ["gilberto-souza", "projeto-gk", "margareth-almeida", "nao-era-falta-de-amor", "express-solution"] },
  { id: "app", pt: ["Apps que funcionam offline", "Aplicativos instaláveis no celular, com voz e sem internet."], en: ["Offline-ready apps", "Installable phone apps that work with voice and without internet."], proof: ["caa-neuro"] },
]

export const stats = (lang: Lang) => {
  const n = projects.length
  const s = Object.keys(sectors).length
  return lang === "en"
    ? [[String(n), "projects live now"], [String(s), "industries"], ["3", "interface languages"]] as const
    : [[String(n), "projetos no ar agora"], [String(s), "setores"], ["3", "idiomas de interface"]] as const
}
