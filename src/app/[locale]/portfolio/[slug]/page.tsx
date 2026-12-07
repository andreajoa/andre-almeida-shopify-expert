import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { CaseStage } from "@/components/work/CaseStage"
import { BASE_URL, caseUrl, copyOf, findProject, host, projects, sectors, shot, type Lang } from "@/lib/work"
import { solCopy, solUrl, solutionsForProject } from "@/lib/solutions"

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return ["pt-BR", "en"].flatMap(locale => projects.map(p => ({ locale, slug: p.slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const p = findProject(slug)
  if (!p) return {}
  const lang: Lang = locale === "en" ? "en" : "pt-BR"
  const c = copyOf(p, lang)
  const title = lang === "en" ? `${p.name}: ${c.kind} | Built by Andre Almeida` : `${p.name}: ${c.kind} | Desenvolvido por André Almeida`
  const description = `${c.summary} ${lang === "en" ? "Built by Andre Almeida. See it live at" : "Desenvolvido por André Almeida. Veja no ar em"} ${host(p.url)}.`
  return {
    title, description,
    keywords: [c.query, c.kind, p.name, lang === "en" ? "Andre Almeida portfolio" : "portfólio André Almeida", ...p.stack],
    alternates: { canonical: `${BASE_URL}${caseUrl(slug, lang)}`, languages: { "pt-BR": `${BASE_URL}${caseUrl(slug, "pt-BR")}`, en: `${BASE_URL}${caseUrl(slug, "en")}`, "x-default": `${BASE_URL}${caseUrl(slug, "pt-BR")}` } },
    openGraph: { title, description, type: "article", url: `${BASE_URL}${caseUrl(slug, lang)}`, images: [{ url: `${BASE_URL}${shot(slug)}`, width: 1440, height: 900, alt: p.name }] },
    twitter: { card: "summary_large_image", title, description, images: [`${BASE_URL}${shot(slug)}`] },
  }
}

export default async function CasePage({ params }: Props) {
  const { locale, slug } = await params
  const p = findProject(slug)
  if (!p) notFound()
  const lang: Lang = locale === "en" ? "en" : "pt-BR"
  const isPt = lang !== "en"
  const c = copyOf(p, lang)
  const i = projects.indexOf(p)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]
  const related = [...projects.filter(x => x.sector === p.sector && x.slug !== p.slug), ...projects.filter(x => x.sector !== p.sector)].slice(0, 3)
  const whatsapp = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(isPt ? `Olá André, vi o projeto ${p.name} no seu portfólio e quero algo parecido.` : `Hi Andre, I saw ${p.name} in your portfolio and want something similar.`)}`
  const page = `${BASE_URL}${caseUrl(slug, lang)}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", "@id": `${page}#work`, name: p.name, headline: `${p.name} — ${c.kind}`, description: c.answer, url: p.url, mainEntityOfPage: page, image: `${BASE_URL}${shot(slug)}`, inLanguage: lang, genre: sectors[p.sector][isPt ? "pt" : "en"], keywords: [c.query, ...p.stack].join(", "), creator: { "@type": "Person", "@id": `${BASE_URL}/#andre`, name: "Andre Almeida", url: BASE_URL } },
      { "@type": "FAQPage", mainEntity: c.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "André Almeida", item: `${BASE_URL}/${lang}` }, { "@type": "ListItem", position: 2, name: isPt ? "Portfólio" : "Portfolio", item: `${BASE_URL}/${lang}/portfolio` }, { "@type": "ListItem", position: 3, name: p.name, item: page }] },
    ],
  }

  return <main className="bg-[#f2efe8] text-[#11110f]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

    <section className="relative overflow-hidden bg-[#11110f] px-5 pb-10 pt-32 text-white sm:px-8 md:pt-40 lg:px-10 xl:px-14">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60" style={{ background: `radial-gradient(55% 45% at 70% 75%, ${p.accent}55, transparent 70%)` }} />
      <div className="relative mx-auto max-w-[1600px]">
        <nav aria-label="breadcrumb" className="text-[10px] font-semibold uppercase tracking-[.16em] text-white/45"><Link href={`/${lang}/portfolio`} className="hover:text-white">{isPt ? "Portfólio" : "Portfolio"}</Link> <span className="px-2">/</span> <span className="text-white/75">{p.name}</span></nav>
        <div className="mt-10 grid gap-10 lg:grid-cols-[.58fr_.42fr] lg:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.2em]" style={{ color: p.accent }}>{sectors[p.sector][isPt ? "pt" : "en"]}</p>
            <h1 className="mt-5 font-editorial text-[clamp(3.4rem,8vw,8rem)] leading-[.88] tracking-[-.05em]">{p.name}</h1>
            <p className="mt-5 font-editorial text-2xl italic text-[#c7b18d] sm:text-3xl">{c.kind}</p>
          </div>
          <div>
            <p className="text-base leading-8 text-white/70">{c.answer}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-3 rounded-full bg-[#f2efe8] px-7 text-[10px] font-semibold uppercase tracking-[.14em] text-[#11110f]">{isPt ? "Abrir" : "Open"} {host(p.url)}<ArrowUpRight className="h-4 w-4" /></a>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-3 rounded-full border border-white/25 px-7 text-[10px] font-semibold uppercase tracking-[.14em]">{isPt ? "Quero algo assim" : "I want one like this"}</a>
            </div>
          </div>
        </div>
        <CaseStage slug={p.slug} name={p.name} url={p.url} accent={p.accent} />
      </div>
    </section>

    <section className="px-5 py-24 sm:px-8 md:py-32 lg:px-10 xl:px-14">
      <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-[.35fr_.65fr] lg:gap-16">
        <div>
          <p className="text-[10px] font-semibold tracking-[.2em] text-[#77736b]">{isPt ? "FICHA DO PROJETO" : "PROJECT FACTS"}</p>
          <dl className="mt-8 divide-y divide-[#d4cec2] border-y border-[#d4cec2] text-sm">
            <div className="flex justify-between gap-6 py-4"><dt className="text-[#77736b]">{isPt ? "Desenvolvido por" : "Built by"}</dt><dd className="text-right font-medium">André Almeida</dd></div>
            <div className="flex justify-between gap-6 py-4"><dt className="text-[#77736b]">{isPt ? "Tipo" : "Type"}</dt><dd className="text-right font-medium">{c.kind}</dd></div>
            <div className="flex justify-between gap-6 py-4"><dt className="text-[#77736b]">{isPt ? "No ar em" : "Live at"}</dt><dd className="text-right font-medium"><a href={p.url} target="_blank" rel="noopener noreferrer" className="underline decoration-[#c7b18d] underline-offset-4">{host(p.url)}</a></dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-2">{p.stack.map(s => <span key={s} className="rounded-full border border-[#11110f]/15 px-3 py-1.5 text-[11px] text-[#3d3a34]">{s}</span>)}</div>
        </div>
        <div>
          <h2 className="font-editorial text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[.98] tracking-[-.04em]">{isPt ? "O que foi construído" : "What was built"}</h2>
          <ol className="mt-10 divide-y divide-[#d4cec2] border-y border-[#d4cec2]">
            {c.built.map((b, n) => <li key={b} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 py-5"><span className="text-[10px] font-semibold tracking-[.15em] text-[#a08967]">{String(n + 1).padStart(2, "0")}</span><span className="text-lg leading-8">{b}</span></li>)}
          </ol>
          <div className="mt-14 rounded-2xl bg-[#e8e3d8] p-7 sm:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#77736b]">{isPt ? "Procurando" : "Looking for"}</p>
            <h2 className="mt-3 font-editorial text-3xl leading-tight tracking-[-.03em] sm:text-4xl">{c.query}?</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#625e56]">{isPt ? `${p.name} mostra como isso funciona na prática. André Almeida desenvolve projetos assim sob encomenda, do design ao código, ao pagamento, à IA e à hospedagem.` : `${p.name} shows how it works in practice. Andre Almeida builds projects like this on request, from design to code, payments, AI and hosting.`}</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#11110f] px-6 text-[10px] font-semibold uppercase tracking-[.14em] text-white">{isPt ? "Conversar no WhatsApp" : "Chat on WhatsApp"}<ArrowUpRight className="h-4 w-4" /></a>
            {solutionsForProject(p.slug).length > 0 && <div className="mt-8 border-t border-[#cfc8bc] pt-6"><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#77736b]">{isPt ? "Soluções relacionadas" : "Related solutions"}</p><ul className="mt-3 space-y-2">{solutionsForProject(p.slug).map(s => <li key={s.id}><Link href={solUrl(s, lang)} className="inline-flex items-start gap-2 text-[15px] leading-6 underline decoration-[#c7b18d] underline-offset-4"><ArrowRight className="mt-1 h-4 w-4 shrink-0" />{solCopy(s, lang).h1}</Link></li>)}</ul></div>}
          </div>
        </div>
      </div>
    </section>

    <section className="border-t border-[#d4cec2] px-5 py-24 sm:px-8 lg:px-10 xl:px-14">
      <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[.35fr_.65fr] lg:gap-16">
        <p className="text-[10px] font-semibold tracking-[.2em] text-[#77736b]">{isPt ? "PERGUNTAS" : "QUESTIONS"}</p>
        <div className="divide-y divide-[#d4cec2] border-y border-[#d4cec2]">
          {c.faq.map(f => <details key={f.q} className="group py-6" open><summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-editorial text-2xl tracking-[-.02em] sm:text-3xl">{f.q}<span className="text-xl text-[#a08967] transition group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl text-base leading-8 text-[#625e56]">{f.a}</p></details>)}
        </div>
      </div>
    </section>

    <section className="border-t border-[#d4cec2] px-5 py-24 sm:px-8 lg:px-10 xl:px-14">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="font-editorial text-4xl tracking-[-.035em] sm:text-5xl">{isPt ? "Outros projetos" : "More projects"}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {related.map(r => <Link key={r.slug} href={caseUrl(r.slug, lang)} className="group border-t border-[#cfc8bc] pt-5"><p className="text-[9px] font-semibold uppercase tracking-[.15em] text-[#a08967]">{sectors[r.sector][isPt ? "pt" : "en"]}</p><p className="mt-3 font-editorial text-3xl tracking-[-.03em] group-hover:underline">{r.name}</p><p className="mt-2 text-sm leading-6 text-[#666259]">{copyOf(r, lang).kind}</p></Link>)}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#d4cec2] pt-8 text-[10px] font-semibold uppercase tracking-[.14em]">
          <Link href={caseUrl(prev.slug, lang)} className="inline-flex items-center gap-2"><ArrowLeft className="h-4 w-4" />{prev.name}</Link>
          <Link href={`/${lang}/portfolio`} className="text-[#77736b]">{isPt ? "Todos os projetos" : "All projects"}</Link>
          <Link href={caseUrl(next.slug, lang)} className="inline-flex items-center gap-2">{next.name}<ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  </main>
}
