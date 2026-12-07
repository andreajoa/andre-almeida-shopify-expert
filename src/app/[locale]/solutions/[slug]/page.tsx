import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { BrowserShot } from "@/components/work/BrowserShot"
import { BASE_URL, caseUrl, copyOf, findProject, type Lang } from "@/lib/work"
import { findSolution, solCopy, solUrl, solutions } from "@/lib/solutions"

type Props = { params: Promise<{ locale: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return solutions.flatMap(s => [{ locale: "pt-BR", slug: s.pt.slug }, { locale: "en", slug: s.en.slug }])
}

const langOf = (locale: string): Lang => (locale === "en" ? "en" : "pt-BR")

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const lang = langOf(locale)
  const s = findSolution(lang, slug)
  if (!s) return {}
  const c = solCopy(s, lang)
  const title = `${c.h1} | ${lang === "en" ? "Andre Almeida" : "André Almeida"}`
  return {
    title: { absolute: title },
    description: c.meta,
    alternates: {
      canonical: `${BASE_URL}${solUrl(s, lang)}`,
      languages: { "pt-BR": `${BASE_URL}${solUrl(s, "pt-BR")}`, "en-US": `${BASE_URL}${solUrl(s, "en")}`, "x-default": `${BASE_URL}${solUrl(s, "pt-BR")}` },
    },
    openGraph: { title, description: c.meta, type: "website", url: `${BASE_URL}${solUrl(s, lang)}`, locale: lang === "en" ? "en_US" : "pt_BR" },
  }
}

export default async function SolutionPage({ params }: Props) {
  const { locale, slug } = await params
  const lang = langOf(locale)
  const s = findSolution(lang, slug)
  if (!s) notFound()
  const c = solCopy(s, lang)
  const isPt = lang !== "en"
  const page = `${BASE_URL}${solUrl(s, lang)}`
  const proof = s.proof.map(findProject).filter((p): p is NonNullable<typeof p> => !!p)
  const related = solutions.filter(x => x.id !== s.id).slice(0, 6)
  const whatsapp = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(isPt ? `Olá André, vi a página "${c.h1}" e quero conversar.` : `Hi Andre, I saw "${c.h1}" and want to talk.`)}`
  const area = isPt ? { "@type": "Country", name: "Brazil" } : { "@type": "Country", name: "United States" }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": `${page}#service`, name: c.h1, description: c.answer, url: page, serviceType: c.h1, areaServed: [area], availableLanguage: isPt ? ["pt-BR"] : ["en-US", "pt-BR"], provider: { "@type": "Person", "@id": `${BASE_URL}/#andre`, name: "Andre Almeida", url: BASE_URL }, audience: { "@type": "Audience", audienceType: c.for.join("; ") }, hasOfferCatalog: { "@type": "OfferCatalog", name: c.h1, itemListElement: c.includes.map(name => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })) }, subjectOf: proof.map(p => ({ "@type": "CreativeWork", name: p.name, url: `${BASE_URL}${caseUrl(p.slug, lang)}` })) },
      { "@type": "FAQPage", mainEntity: c.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: isPt ? "André Almeida" : "Andre Almeida", item: `${BASE_URL}/${lang}` }, { "@type": "ListItem", position: 2, name: isPt ? "Soluções" : "Solutions", item: `${BASE_URL}/${lang}/solutions` }, { "@type": "ListItem", position: 3, name: c.h1, item: page }] },
    ],
  }

  const steps = isPt
    ? [["Conversa", "Você explica o negócio pelo WhatsApp. Eu devolvo o plano, o prazo e o valor."], ["Construção", "Design, código, pagamentos, IA e hospedagem. Você acompanha e aprova."], ["No ar", "Publicado, enviado ao Google e ao Bing, com painel para acompanhar os resultados."]]
    : [["Talk", "Tell me about your business on WhatsApp or email. I send back the plan, timeline and price."], ["Build", "Design, code, payments, AI and hosting. You follow along and approve."], ["Launch", "Live, submitted to Google and Bing, with a dashboard to track results."]]

  return <main className="bg-[#f2efe8] text-[#11110f]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

    <section className="relative overflow-hidden bg-[#11110f] px-5 pb-20 pt-32 text-white sm:px-8 md:pb-28 md:pt-40 lg:px-10 xl:px-14">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_80%_60%,rgba(199,177,141,.18),transparent_70%)]" />
      <div className="relative mx-auto max-w-[1400px]">
        <nav aria-label="breadcrumb" className="text-[10px] font-semibold uppercase tracking-[.16em] text-white/45"><Link href={`/${lang}/solutions`} className="hover:text-white">{isPt ? "Soluções" : "Solutions"}</Link></nav>
        <div className="mt-8 grid gap-12 lg:grid-cols-[.6fr_.4fr] lg:items-end">
          <h1 className="font-editorial text-[clamp(2.8rem,5.8vw,6rem)] leading-[.92] tracking-[-.045em] [text-wrap:balance]">{c.h1}</h1>
          <div>
            <p className="text-base leading-8 text-white/72">{c.answer}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-3 rounded-full bg-[#f2efe8] px-7 text-[10px] font-semibold uppercase tracking-[.14em] text-[#11110f]">{isPt ? "Pedir orçamento" : "Get a quote"}<ArrowUpRight className="h-4 w-4" /></a>
              <Link href={`/${lang}/portfolio`} className="inline-flex min-h-13 items-center gap-3 rounded-full border border-white/25 px-7 text-[10px] font-semibold uppercase tracking-[.14em]">{isPt ? "Ver projetos no ar" : "See live projects"}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-10 xl:px-14">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[.4fr_.6fr]">
        <div>
          <h2 className="font-editorial text-4xl tracking-[-.035em] sm:text-5xl">{isPt ? "Para quem é" : "Who it is for"}</h2>
          <ul className="mt-8 divide-y divide-[#d4cec2] border-y border-[#d4cec2]">{c.for.map(f => <li key={f} className="py-4 text-lg leading-7">{f}</li>)}</ul>
        </div>
        <div>
          <h2 className="font-editorial text-4xl tracking-[-.035em] sm:text-5xl">{isPt ? "O que está incluído" : "What is included"}</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">{c.includes.map(i => <li key={i} className="flex gap-3 rounded-2xl bg-[#e8e3d8] p-5 text-[15px] leading-6"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8a7a5c]" />{i}</li>)}</ul>
        </div>
      </div>
    </section>

    {proof.length > 0 && <section className="border-t border-[#d4cec2] px-5 py-20 sm:px-8 md:py-28 lg:px-10 xl:px-14">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-editorial text-4xl tracking-[-.035em] sm:text-5xl">{isPt ? "Projetos no ar que fazem isso" : "Live projects that do this"}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {proof.map(p => <Link key={p.slug} href={caseUrl(p.slug, lang)} className="group block">
            <BrowserShot slug={p.slug} name={p.name} url={p.url} accent={p.accent} sizes="(max-width: 768px) 92vw, 30vw" />
            <p className="mt-4 font-editorial text-2xl tracking-[-.03em] group-hover:underline">{p.name}</p>
            <p className="mt-1 text-sm text-[#666259]">{copyOf(p, lang).kind}</p>
          </Link>)}
        </div>
      </div>
    </section>}

    <section className="bg-[#e8e3d8] px-5 py-20 sm:px-8 md:py-28 lg:px-10 xl:px-14">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-editorial text-4xl tracking-[-.035em] sm:text-5xl">{isPt ? "Como funciona" : "How it works"}</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">{steps.map(([h, p], i) => <li key={h} className="rounded-2xl bg-[#f2efe8] p-7"><span className="font-mono text-[11px] text-[#a08967]">0{i + 1}</span><h3 className="mt-6 font-editorial text-3xl tracking-[-.03em]">{h}</h3><p className="mt-3 text-[15px] leading-7 text-[#625e56]">{p}</p></li>)}</ol>
      </div>
    </section>

    <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-10 xl:px-14">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[.35fr_.65fr]">
        <h2 className="font-editorial text-4xl tracking-[-.035em] sm:text-5xl">{isPt ? "Perguntas frequentes" : "Frequently asked questions"}</h2>
        <div className="divide-y divide-[#d4cec2] border-y border-[#d4cec2]">{c.faq.map(f => <details key={f.q} className="group py-6" open><summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-editorial text-2xl tracking-[-.02em] sm:text-3xl">{f.q}<span className="text-xl text-[#a08967] transition group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl text-base leading-8 text-[#625e56]">{f.a}</p></details>)}</div>
      </div>
    </section>

    <section className="border-t border-[#d4cec2] px-5 py-20 sm:px-8 lg:px-10 xl:px-14">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-editorial text-3xl tracking-[-.03em] sm:text-4xl">{isPt ? "Outras soluções" : "Other solutions"}</h2>
        <div className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">{related.map(r => <Link key={r.id} href={solUrl(r, lang)} className="group flex items-start justify-between gap-4 border-t border-[#cfc8bc] pt-4 text-[15px] leading-6"><span className="group-hover:underline">{solCopy(r, lang).h1}</span><ArrowRight className="mt-1 h-4 w-4 shrink-0" /></Link>)}</div>
      </div>
    </section>

    <section className="bg-[#11110f] px-5 py-20 text-white sm:px-8 md:py-28 lg:px-10 xl:px-14"><div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[.65fr_.35fr] lg:items-end"><h2 className="font-editorial text-[clamp(2.4rem,5vw,5rem)] leading-[.95] tracking-[-.045em]">{isPt ? "Me conte o seu negócio." : "Tell me about your business."} <span className="italic text-[#c7b18d]">{isPt ? "Eu digo como resolver." : "I will show you how to solve it."}</span></h2><div><p className="text-sm leading-7 text-white/60">{isPt ? "Uma conversa no WhatsApp e você recebe o plano, o prazo e o valor." : "One conversation and you get the plan, timeline and price, in English or Portuguese."}</p><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#f2efe8] px-7 text-[10px] font-semibold uppercase tracking-[.14em] text-[#11110f]">{isPt ? "Conversar no WhatsApp" : "Chat on WhatsApp"}<ArrowUpRight className="h-4 w-4" /></a><p className="mt-4 text-xs text-white/45">{SITE_CONFIG.email}</p></div></div></section>
  </main>
}
