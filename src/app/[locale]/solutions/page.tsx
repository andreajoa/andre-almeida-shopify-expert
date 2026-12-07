import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { BASE_URL, type Lang } from "@/lib/work"
import { solCopy, solUrl, solutions } from "@/lib/solutions"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const lang: Lang = locale === "en" ? "en" : "pt-BR"
  const title = lang === "en" ? "Web, Ecommerce, SaaS and AI Solutions for US Businesses | Andre Almeida" : "Soluções em Sites, Lojas, SaaS e IA para Empresas | André Almeida"
  const description = lang === "en"
    ? "Small business websites, custom online stores, WhatsApp AI chatbots, Instagram DM automation, custom SaaS, bilingual Portuguese-English sites and SEO/GEO, built by Andre Almeida."
    : "Site profissional, loja virtual com Pix, atendimento no WhatsApp com IA, automação de Instagram, SaaS sob medida, site para brasileiros nos EUA e SEO/GEO, por André Almeida."
  return {
    title: { absolute: title }, description,
    alternates: { canonical: `${BASE_URL}/${lang}/solutions`, languages: { "pt-BR": `${BASE_URL}/pt-BR/solutions`, "en-US": `${BASE_URL}/en/solutions`, "x-default": `${BASE_URL}/pt-BR/solutions` } },
  }
}

export default async function SolutionsHub({ params }: Props) {
  const { locale } = await params
  const lang: Lang = locale === "en" ? "en" : "pt-BR"
  const isPt = lang !== "en"
  const jsonLd = { "@context": "https://schema.org", "@type": "ItemList", name: isPt ? "Soluções de André Almeida" : "Andre Almeida solutions", itemListElement: solutions.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${BASE_URL}${solUrl(s, lang)}`, name: solCopy(s, lang).h1 })) }

  return <main className="bg-[#f2efe8] text-[#11110f]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <section className="bg-[#11110f] px-5 pb-20 pt-32 text-white sm:px-8 md:pt-40 lg:px-10 xl:px-14">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#c7b18d]">{isPt ? "Soluções" : "Solutions"}</p>
        <h1 className="mt-6 max-w-5xl font-editorial text-[clamp(3rem,6.4vw,6.6rem)] leading-[.9] tracking-[-.05em]">{isPt ? "O que eu construo," : "What I build,"} <span className="italic text-[#c7b18d]">{isPt ? "pelo problema que você quer resolver." : "by the problem you need solved."}</span></h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-white/65">{isPt ? "Escolha a sua situação. Cada página explica o que entra, para quem é, mostra projetos no ar que já fazem isso e responde as dúvidas mais comuns." : "Pick your situation. Each page explains what is included, who it is for, shows live projects that already do it and answers common questions. Serving businesses in the United States and Brazil."}</p>
      </div>
    </section>
    <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-10 xl:px-14">
      <div className="mx-auto grid max-w-[1400px] gap-x-10 gap-y-2 md:grid-cols-2">
        {solutions.map((s, i) => { const c = solCopy(s, lang); return (
          <Link key={s.id} href={solUrl(s, lang)} className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 border-t border-[#d4cec2] py-7">
            <span className="pt-2 font-mono text-[11px] text-[#a08967]">{String(i + 1).padStart(2, "0")}</span>
            <span><span className="block font-editorial text-2xl leading-tight tracking-[-.025em] group-hover:underline sm:text-3xl">{c.h1}</span><span className="mt-2 block text-sm leading-6 text-[#666259]">{c.for.slice(0, 2).join(" · ")}</span></span>
            <ArrowRight className="mt-3 h-4 w-4" />
          </Link>
        ) })}
      </div>
    </section>
  </main>
}
