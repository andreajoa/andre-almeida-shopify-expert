import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { WorkOrbit } from "@/components/work/WorkOrbit"
import { FeaturedReel } from "@/components/work/FeaturedReel"
import { WorkIndex } from "@/components/work/WorkIndex"
import { BASE_URL, capabilities, caseUrl, copyOf, featuredProjects, findProject, projects, shot, stats, type Lang } from "@/lib/work"

type Props = { params: Promise<{ locale: string }> }

const faqs = (lang: Lang) => lang === "en" ? [
  { q: "Who is Andre Almeida?", a: `Andre Almeida is a developer of websites, ecommerce stores, SaaS products, AI agents and automation. This portfolio lists ${projects.length} projects he built that are live today, each with a link to the real site.` },
  { q: "What kind of project does Andre Almeida build?", a: "Business websites, online stores with Pix and card checkout, subscription SaaS, AI agents for WhatsApp and Instagram, email platforms, hosting, apps that work offline, and SEO/GEO pages that show up on Google and in AI answers." },
  { q: "Are these projects real and online?", a: "Yes. Every project on this page is live. Each card opens the real website, and each project page explains what was built and with which technology." },
  { q: "Can Andre build something that is not in the portfolio?", a: "Yes. The portfolio shows the range of skills: design, code, payments, AI, automation, hosting and search. A new project combines those same pieces for your business." },
] : [
  { q: "Quem é André Almeida?", a: `André Almeida é desenvolvedor de sites, lojas virtuais, produtos SaaS, agentes de IA e automação. Este portfólio reúne ${projects.length} projetos desenvolvidos por ele que estão no ar hoje, cada um com o link do site real.` },
  { q: "Que tipo de projeto André Almeida desenvolve?", a: "Sites para empresas, lojas virtuais com Pix e cartão, SaaS com assinatura, agentes de IA para WhatsApp e Instagram, plataformas de e-mail, hospedagem, aplicativos que funcionam offline e páginas de SEO e GEO que aparecem no Google e nas respostas das IAs." },
  { q: "Esses projetos são reais e estão no ar?", a: "Sim. Todos os projetos desta página estão no ar. Cada cartão abre o site de verdade, e a página de cada projeto explica o que foi construído e com qual tecnologia." },
  { q: "André faz projetos diferentes dos que estão no portfólio?", a: "Sim. O portfólio mostra o repertório: design, código, pagamentos, IA, automação, hospedagem e busca. Um projeto novo combina essas mesmas peças para o seu negócio." },
]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const lang: Lang = locale === "en" ? "en" : "pt-BR"
  const n = projects.length
  const title = lang === "en" ? `Portfolio: ${n} Live Websites, Stores, SaaS & AI Products | Andre Almeida` : `Portfólio: ${n} Sites, Lojas, SaaS e IA no Ar | André Almeida`
  const description = lang === "en"
    ? `${n} real projects built by Andre Almeida and live today: WhatsApp AI support, Instagram automation, ecommerce, exam-prep store, hosting, newsletter platform, autism apps and local sites.`
    : `${n} projetos reais desenvolvidos por André Almeida e no ar hoje: atendimento no WhatsApp com IA, automação de Instagram, e-commerce, loja de apostilas, hospedagem, newsletter, apps para autismo e sites locais.`
  return {
    title, description,
    alternates: { canonical: `${BASE_URL}/${lang}/portfolio`, languages: { "pt-BR": `${BASE_URL}/pt-BR/portfolio`, en: `${BASE_URL}/en/portfolio`, "x-default": `${BASE_URL}/pt-BR/portfolio` } },
    openGraph: { title, description, url: `${BASE_URL}/${lang}/portfolio`, type: "website", images: [{ url: `${BASE_URL}${shot(featuredProjects[0].slug)}`, width: 1440, height: 900 }] },
  }
}

export default async function PortfolioPage({ params }: Props) {
  const { locale } = await params
  const lang: Lang = locale === "en" ? "en" : "pt-BR"
  const isPt = lang !== "en"
  const whatsapp = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(isPt ? "Olá André, vi seu portfólio e quero conversar sobre um projeto." : "Hi Andre, I saw your portfolio and want to discuss a project.")}`
  const ring = [...featuredProjects, ...projects.filter(p => !p.featured)].slice(0, 12)
  const qa = faqs(lang)
  const words = isPt
    ? ["Sites", "E-commerce", "SaaS", "Agentes de IA", "WhatsApp", "Instagram API", "Pix e cartão", "Assinaturas", "CRM", "E-mail em escala", "SEO e GEO", "Hospedagem", "Apps offline", "Audiobooks com IA"]
    : ["Websites", "Ecommerce", "SaaS", "AI agents", "WhatsApp", "Instagram API", "Payments", "Subscriptions", "CRM", "Email at scale", "SEO & GEO", "Hosting", "Offline apps", "AI audiobooks"]

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": `${BASE_URL}/${lang}/portfolio#page`, url: `${BASE_URL}/${lang}/portfolio`, name: isPt ? "Portfólio de André Almeida" : "Andre Almeida portfolio", inLanguage: lang, about: { "@id": `${BASE_URL}/#andre` }, mainEntity: { "@id": `${BASE_URL}/${lang}/portfolio#list` } },
      { "@type": "ItemList", "@id": `${BASE_URL}/${lang}/portfolio#list`, numberOfItems: projects.length, itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${BASE_URL}${caseUrl(p.slug, lang)}`, name: `${p.name} — ${copyOf(p, lang).kind}` })) },
      { "@type": "FAQPage", mainEntity: qa.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "André Almeida", item: `${BASE_URL}/${lang}` }, { "@type": "ListItem", position: 2, name: isPt ? "Portfólio" : "Portfolio", item: `${BASE_URL}/${lang}/portfolio` }] },
    ],
  }

  return <main className="bg-[#f2efe8] text-[#11110f]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <WorkOrbit lang={lang} ring={ring} stats={stats(lang)} whatsapp={whatsapp} />

    <div className="overflow-hidden border-y border-white/10 bg-[#11110f] py-5 text-white" aria-hidden>
      <div className="work-marquee flex w-max gap-10 whitespace-nowrap font-editorial text-3xl italic text-white/80 sm:text-5xl">{[...words, ...words].map((w, i) => <span key={i} className="flex items-center gap-10">{w}<span className="h-2 w-2 rounded-full bg-[#c7b18d]" /></span>)}</div>
      <div className="work-marquee-rev mt-3 flex w-max gap-8 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[.22em] text-white/35">{[...projects, ...projects].map((p, i) => <span key={i}>{p.name} ·</span>)}</div>
    </div>

    <FeaturedReel lang={lang} items={featuredProjects} />

    <section className="bg-[#11110f] px-5 py-24 text-white sm:px-8 md:py-32 lg:px-10 xl:px-14">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-8 lg:grid-cols-[.35fr_.65fr] lg:gap-16">
          <p className="text-[10px] font-semibold tracking-[.2em] text-[#c7b18d]">{isPt ? "02 / O QUE ISSO PROVA" : "02 / WHAT THIS PROVES"}</p>
          <h2 className="max-w-5xl font-editorial text-[clamp(2.6rem,5.4vw,5.6rem)] leading-[.95] tracking-[-.045em]">{isPt ? "Se eu construí tudo isso," : "If I built all of this,"} <span className="italic text-[#c7b18d]">{isPt ? "o seu projeto cabe aqui." : "your project fits here."}</span></h2>
        </div>
        <div className="mt-16 grid border-t border-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((cap, i) => {
            const [t, d] = isPt ? cap.pt : cap.en
            return (
              <div key={cap.id} className={`border-b border-white/12 py-9 sm:px-6 ${i % 4 !== 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "sm:border-l" : ""}`}>
                <p className="text-[9px] font-semibold tracking-[.16em] text-white/35">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-8 font-editorial text-3xl leading-tight tracking-[-.03em]">{t}</h3>
                <p className="mt-3 text-sm leading-6 text-white/55">{d}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {cap.proof.map(s => { const p = findProject(s); return p ? <Link key={s} href={caseUrl(s, lang)} className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] text-white/70 transition hover:border-[#c7b18d] hover:text-white">{p.name}</Link> : null })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>

    <WorkIndex lang={lang} />

    <section className="border-t border-[#d4cec2] px-5 py-24 sm:px-8 md:py-32 lg:px-10 xl:px-14">
      <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[.35fr_.65fr] lg:gap-16">
        <p className="text-[10px] font-semibold tracking-[.2em] text-[#77736b]">{isPt ? "04 / PERGUNTAS" : "04 / QUESTIONS"}</p>
        <div className="divide-y divide-[#d4cec2] border-y border-[#d4cec2]">
          {qa.map(f => <details key={f.q} className="group py-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-editorial text-2xl tracking-[-.02em] sm:text-3xl">{f.q}<span className="text-xl text-[#a08967] transition group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl text-base leading-8 text-[#625e56]">{f.a}</p></details>)}
        </div>
      </div>
    </section>

    <section className="bg-[#11110f] px-5 py-24 text-white sm:px-8 md:py-32 lg:px-10 xl:px-14"><div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[.7fr_.3fr] lg:items-end"><h2 className="font-editorial text-[clamp(3rem,6vw,6.2rem)] leading-[.92] tracking-[-.045em]">{isPt ? "O próximo projeto da lista" : "The next project on this list"} <span className="italic text-[#c7b18d]">{isPt ? "pode ser o seu." : "could be yours."}</span></h2><div><p className="text-sm leading-7 text-white/55">{isPt ? "Conte o que você precisa. Eu digo como construir, quanto tempo leva e o que entra no projeto." : "Tell me what you need. I will explain how to build it, how long it takes and what is included."}</p><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#f2efe8] px-7 text-[10px] font-semibold uppercase tracking-[.14em] text-[#11110f]">{isPt ? "Conversar sobre meu projeto" : "Discuss my project"}<ArrowUpRight className="h-4 w-4" /></a><div className="mt-6 flex flex-wrap gap-4 text-[10px] font-semibold uppercase tracking-[.13em] text-white/55"><Link href={`/${lang}/services`} className="hover:text-white">{isPt ? "Serviços" : "Services"}</Link><Link href={`/${lang}/websites-ecommerce`} className="hover:text-white">{isPt ? "Sites e e-commerce" : "Websites & ecommerce"}</Link><Link href={`/${lang}/contact`} className="hover:text-white">{isPt ? "Contato" : "Contact"}</Link></div></div></div></section>
  </main>
}
