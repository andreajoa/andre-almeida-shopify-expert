"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { useLocale } from "next-intl"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { Analytics } from "@/lib/analytics"
import { SITE_CONFIG } from "@/lib/constants"
import { caseUrl, host, projects, shot, type Lang } from "@/lib/work"
import { solutions, solCopy, solUrl } from "@/lib/solutions"
import "./machine-home.css"

gsap.registerPlugin(useGSAP)

const FAN = ["atenza", "trilha-aprova", "flownexa", "caa-neuro", "thony-oliveira-imoveis", "amb-boutique"]
const NAMES = ["atenza", "flownexa", "nexacloud", "novamail", "trilha-aprova", "amb-boutique", "caa-neuro", "tudo-sume", "verotask"]

const copy = {
  "pt-BR": {
    eyebrow: "Sites · Lojas virtuais · IA no WhatsApp e Instagram · Pagamentos",
    h1: ["Eu construo a", "máquina que"], h1em: "vende por você.",
    lead: [["Seu cliente ", ""], ["encontra você no Google", "s"], [", entra no seu site, ", ""], ["tira a dúvida com uma IA no WhatsApp", "s"], [", paga com ", ""], ["Pix ou cartão", "s"], [" e recebe na hora. Eu desenho, programo, conecto e coloco tudo no ar, do começo ao fim.", ""]],
    forwho: ["Empresas e prestadores de serviço", "Lojas e marcas", "Autores e especialistas", "Quem tem uma ideia de app"],
    cta: "Quero a minha máquina", cta2: (n: number) => `Ver ${n} projetos no ar`, micro: "Resposta no mesmo dia · Projeto sob medida, sem template",
    stageLabel: "Animação: a jornada do cliente, do Google ao pagamento",
    tags: ["01 · ENCONTRA", "02 · CONHECE", "03 · PERGUNTA", "04 · PAGA", "05 · VOCÊ ACOMPANHA"],
    query: "loja de roupa com entrega rápida", brand: "Sua Marca", domain: "suamarca.com.br",
    gTitle: "Sua Marca · Compre online com entrega rápida", gDesc: "Frete grátis acima de R$ 199. Pague com Pix ou cartão em até 12x.",
    gAiTitle: "Visão geral criada por IA", gAi: "A Sua Marca é uma loja online que entrega em todo o Brasil e atende pelo WhatsApp…",
    siteH: "Feito para quem não aceita o comum.", siteP: "Coleção nova com entrega para todo o Brasil e troca grátis em 30 dias.", buy: "Comprar agora", price: "R$ 147",
    online: "online agora", ia: "ASSISTENTE COM IA",
    chat: ["Oi! Tem no tamanho M? Chega até sexta?", "Tem sim! O M está disponível e chega quinta em São Paulo. Quer o link com Pix?", "Quero!", "Aqui está: suamarca.com.br/pix 💚"],
    paid: "Pagamento aprovado", paidSub: "Pix · R$ 147,00 · agora",
    salesLabel: "Vendas hoje", currency: "R$", from: 1176, to: 1323, locale: "pt-BR", pills: ["8 pedidos", "3 pela IA", "Google"],
    tlTitle: "A jornada que eu construo para o seu cliente",
    steps: ["Pesquisa no Google e acha o seu negócio", "Entra no site rápido, bonito e claro", "Pergunta no WhatsApp e a IA responde", "Paga com Pix ou cartão", "Você vê a venda no painel"],
    ticker: ["Sites para empresas", "Lojas virtuais", "Atendimento com IA", "Automação de Instagram", "Pix e cartão", "Assinaturas", "SEO e GEO", "Apps", "Hospedagem"],
    whoEyebrow: "Para quem é", whoH: "Você tem um negócio.", whoEm: "Eu monto a parte da internet que vende.",
    who: [
      { h: "Empresas e prestadores de serviço", p: "Para ser encontrado e atender rápido, sem perder cliente no WhatsApp.", li: ["Site que aparece no Google", "Atendente com IA 24 horas", "Agenda e orçamento online"], ex: "thony-oliveira-imoveis", sol: "business-website" },
      { h: "Lojas e marcas", p: "Para vender todo dia com loja própria, sem depender só de marketplace.", li: ["Loja com Pix, cartão e frete", "Carrinho abandonado e e-mails", "Produtos no Google Shopping"], ex: "amb-boutique", sol: "online-store" },
      { h: "Autores e especialistas", p: "Para vender livro, curso ou material digital com entrega automática.", li: ["Página de vendas com narrativa", "PDF e áudio entregues na hora", "Captação de e-mails"], ex: "trilha-aprova", sol: "digital-products" },
      { h: "Quem tem uma ideia de app", p: "Para tirar o produto do papel com login, plano e cobrança mensal.", li: ["SaaS com assinatura", "Painel do cliente", "Agentes de IA no produto"], ex: "atenza", sol: "saas" },
    ],
    live: "No ar:",
    howEyebrow: "Como funciona", howH: "Três etapas.", howEm: "Você só precisa da primeira.",
    how: [["01 · CONVERSA", "Você explica o negócio", "Pelo WhatsApp: o que vende, para quem e onde perde cliente hoje. Eu devolvo o plano e o prazo."], ["02 · CONSTRUÇÃO", "Eu faço tudo", "Design, código, pagamento, IA, e-mails, domínio e hospedagem. Você acompanha e aprova."], ["03 · NO AR", "Começa a vender", "Publicado, aparecendo no Google e com painel para você ver visitas, conversas e vendas."]],
    proofEyebrow: "Prova, não promessa", proofH: "projetos no ar. Abra qualquer um.",
    proofP: "Cada um foi feito do zero, em setores diferentes: moda, educação, saúde, imóveis, livros, SaaS e IA. Se eu fiz esses, o seu cabe aqui.",
    proofCta: "Ver o portfólio", more: (n: number) => `+${n}`,
    finalH: "Me conte o seu negócio.", finalEm: "Eu digo como ele vai vender pela internet.",
    finalP: "Sem formulário longo. Uma conversa no WhatsApp e você recebe o plano, o prazo e o valor.", finalCta: "Conversar no WhatsApp",
    wa: "Olá André, vi seu site e quero a minha máquina de vendas.",
  },
  en: {
    eyebrow: "Websites · Online stores · AI on WhatsApp & Instagram · Payments",
    h1: ["I build the", "machine that"], h1em: "sells for you.",
    lead: [["Your customer ", ""], ["finds you on Google", "s"], [", lands on your site, ", ""], ["gets answers from an AI on WhatsApp", "s"], [", pays by ", ""], ["card or Pix", "s"], [" and gets it instantly. I design, code, connect and launch it all, start to finish.", ""]],
    forwho: ["Businesses and service providers", "Stores and brands", "Authors and experts", "Anyone with an app idea"],
    cta: "I want my machine", cta2: (n: number) => `See ${n} live projects`, micro: "Same-day reply · Custom build, no templates",
    stageLabel: "Animation: the customer journey from Google to payment",
    tags: ["01 · FINDS YOU", "02 · VISITS", "03 · ASKS", "04 · PAYS", "05 · YOU TRACK IT"],
    query: "clothing store fast delivery", brand: "Your Brand", domain: "yourbrand.com",
    gTitle: "Your Brand · Shop online with fast delivery", gDesc: "Free shipping over $99. Pay by card, Apple Pay or PayPal.",
    gAiTitle: "AI Overview", gAi: "Your Brand is an online store that ships nationwide and answers customers on WhatsApp…",
    siteH: "Made for people who skip the ordinary.", siteP: "New collection with nationwide shipping and free 30-day returns.", buy: "Shop now", price: "$29",
    online: "online now", ia: "AI ASSISTANT",
    chat: ["Hi! Do you have it in M? Can it arrive by Friday?", "Yes! Size M is in stock and arrives Thursday. Want the checkout link?", "Yes please!", "Here you go: yourbrand.com/checkout 💚"],
    paid: "Payment approved", paidSub: "Card · $29.00 · just now",
    salesLabel: "Sales today", currency: "$", from: 236, to: 265, locale: "en-US", pills: ["8 orders", "3 via AI", "Google"],
    tlTitle: "The journey I build for your customer",
    steps: ["Searches Google and finds your business", "Lands on a fast, clear website", "Asks on WhatsApp and the AI answers", "Pays by card or Pix", "You see the sale on your dashboard"],
    ticker: ["Business websites", "Online stores", "AI customer service", "Instagram automation", "Payments", "Subscriptions", "SEO & GEO", "Apps", "Hosting"],
    whoEyebrow: "Who it is for", whoH: "You have a business.", whoEm: "I build the online part that sells.",
    who: [
      { h: "Businesses and service providers", p: "Get found and reply fast, without losing customers on WhatsApp.", li: ["A site that ranks on Google", "24/7 AI assistant", "Online booking and quotes"], ex: "thony-oliveira-imoveis", sol: "business-website" },
      { h: "Stores and brands", p: "Sell every day on your own store, not only on marketplaces.", li: ["Store with card, Pix and shipping", "Abandoned cart and emails", "Products on Google Shopping"], ex: "amb-boutique", sol: "online-store" },
      { h: "Authors and experts", p: "Sell a book, course or digital product with automatic delivery.", li: ["Story-driven sales page", "PDF and audio delivered instantly", "Email capture"], ex: "trilha-aprova", sol: "digital-products" },
      { h: "Anyone with an app idea", p: "Launch the product with login, plans and monthly billing.", li: ["Subscription SaaS", "Customer dashboard", "AI agents inside the product"], ex: "atenza", sol: "saas" },
    ],
    live: "Live:",
    howEyebrow: "How it works", howH: "Three steps.", howEm: "You only need the first one.",
    how: [["01 · TALK", "You explain the business", "On WhatsApp: what you sell, to whom and where you lose customers today. I send back the plan and timeline."], ["02 · BUILD", "I do everything", "Design, code, payments, AI, emails, domain and hosting. You follow along and approve."], ["03 · LIVE", "You start selling", "Published, showing up on Google, with a dashboard for visits, conversations and sales."]],
    proofEyebrow: "Proof, not promises", proofH: "live projects. Open any of them.",
    proofP: "Each one built from scratch, across fashion, education, health, real estate, books, SaaS and AI. If I built these, yours fits here.",
    proofCta: "See the portfolio", more: (n: number) => `+${n}`,
    finalH: "Tell me about your business.", finalEm: "I will show you how it sells online.",
    finalP: "No long forms. One WhatsApp conversation and you get the plan, timeline and price.", finalCta: "Chat on WhatsApp",
    wa: "Hi Andre, I saw your website and I want my sales machine.",
  },
} as const

export function MachineHome() {
  const locale = useLocale()
  const lang: Lang = locale === "en" ? "en" : "pt-BR"
  const c = copy[lang]
  const root = useRef<HTMLDivElement>(null)
  const n = projects.length
  const whatsapp = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(c.wa)}`
  const byslug = (s: string) => projects.find(p => p.slug === s)!

  useGSAP(() => {
    const el = root.current
    if (!el) return
    const one = (s: string) => el.querySelector(s) as HTMLElement
    const all = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s))
    const layers = all(".layer"), steps = all(".step")
    const fan = all(".fan .shot")
    fan.forEach((s, i) => { const a = i - (fan.length - 1) / 2; gsap.set(s, { rotation: a * 7, x: a * 46, y: Math.abs(a) * 14, z: -Math.abs(a) * 40, zIndex: 10 - Math.abs(Math.round(a)) }) })
    const setStep = (k: number) => {
      layers.forEach((l, i) => { l.classList.toggle("on", i === k); l.classList.toggle("dim", i !== k) })
      steps.forEach((s, i) => s.classList.toggle("on", i === k))
    }
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const fill = one(".fill"), tc = one(".tc"), q = one(".typed"), sales = one(".sales")
      const msgs = all(".wa-body .msg"), typing = one(".typing")
      const fmt = (v: number) => Math.round(v).toLocaleString(c.locale)

      gsap.from(all(".mh-hero h1 .l span"), { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.09 })
      gsap.from(all(".mh-hero .lead, .forwho span, .mh-hero .ctas a, .micro"), { y: 18, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.05, delay: 0.4 })
      gsap.from(layers, { z: -900, opacity: 0, rotationY: 40, duration: 1.6, ease: "expo.out", stagger: 0.12, delay: 0.2 })

      const D = 20
      const tl = gsap.timeline({ repeat: -1, defaults: { ease: "power2.out" }, onUpdate() { const t = tl.time(); fill.style.width = `${(t / D) * 100}%`; tc.textContent = `00:${String(Math.floor(t)).padStart(2, "0")}` } })
      tl.call(() => { q.textContent = ""; gsap.set(msgs, { opacity: 0, y: 8 }); gsap.set(typing, { opacity: 0 }); sales.textContent = fmt(c.from); setStep(0) }, undefined, 0)
      const o = { n: 0 }
      tl.to(o, { n: c.query.length, duration: 2.2, ease: "none", onUpdate() { q.textContent = c.query.slice(0, Math.round(o.n)) } }, 0.3)
      tl.call(() => setStep(1), undefined, 4)
      tl.fromTo(".l-site .card", { y: 0 }, { y: -10, duration: 0.6, yoyo: true, repeat: 1 }, 4)
      tl.call(() => setStep(2), undefined, 8)
      tl.to(msgs[0], { opacity: 1, y: 0, duration: 0.4 }, 8.3).to(typing, { opacity: 1, duration: 0.2 }, 8.9).to(typing, { opacity: 0, duration: 0.2 }, 9.9)
        .to(msgs[1], { opacity: 1, y: 0, duration: 0.4 }, 10).to(msgs[2], { opacity: 1, y: 0, duration: 0.4 }, 10.9).to(msgs[3], { opacity: 1, y: 0, duration: 0.4 }, 11.4)
      tl.call(() => setStep(3), undefined, 12)
      tl.fromTo(".l-pix .card", { scale: 0.85 }, { scale: 1, duration: 0.7, ease: "back.out(2.4)" }, 12.1)
      tl.call(() => setStep(4), undefined, 16)
      const s = { v: c.from as number }
      tl.to(s, { v: c.to, duration: 1.4, onUpdate() { sales.textContent = fmt(s.v) } }, 16.3)
      tl.to({}, { duration: 0.01 }, D)

      const rig = one(".rig")
      const rx = gsap.quickTo(rig, "rotationX", { duration: 1, ease: "power3.out" }), ry = gsap.quickTo(rig, "rotationY", { duration: 1, ease: "power3.out" })
      const move = (e: PointerEvent) => { rx((e.clientY / innerHeight - 0.5) * -10); ry((e.clientX / innerWidth - 0.5) * 14) }
      addEventListener("pointermove", move)
      layers.forEach((l, i) => gsap.to(l.querySelector(".card"), { y: "+=8", duration: 2.4 + i * 0.3, yoyo: true, repeat: -1, ease: "sine.inOut" }))

      const fanBox = one(".fan")
      const fanMove = (e: PointerEvent) => {
        const r = fanBox.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5
        fan.forEach((sh, i) => { const a = i - (fan.length - 1) / 2; gsap.to(sh, { rotation: a * (7 + x * 6), x: a * (46 + x * 30), rotationY: x * -18, duration: 0.6, ease: "power3.out" }) })
      }
      fanBox.addEventListener("pointermove", fanMove)
      return () => { removeEventListener("pointermove", move); fanBox.removeEventListener("pointermove", fanMove) }
    })
    mm.add("(prefers-reduced-motion: reduce)", () => setStep(4))
  }, { scope: root, dependencies: [lang] })

  return (
    <div ref={root} className="mh">
      <header className="mh-hero">
        <div className="wrap grid">
          <div>
            <p className="eyebrow" style={{ color: "var(--gold)" }}>{c.eyebrow}</p>
            <h1>
              <span className="l"><span>{c.h1[0]}</span></span>
              <span className="l"><span>{c.h1[1]}</span></span>
              <span className="l"><span><em>{c.h1em}</em></span></span>
            </h1>
            <p className="lead">{c.lead.map(([t, s], i) => s ? <strong key={i}>{t}</strong> : <span key={i}>{t}</span>)}</p>
            <div className="forwho" aria-label={c.whoEyebrow}>{c.forwho.map(f => <span key={f}>{f}</span>)}</div>
            <div className="ctas">
              <a className="btn primary" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => Analytics.whatsappClick("machine_hero")}>{c.cta} ↗</a>
              <Link className="btn ghost" href={`/${lang}/portfolio`} onClick={() => Analytics.ctaClick("machine_hero_portfolio")}>{c.cta2(n)}</Link>
            </div>
            <p className="micro">{c.micro}</p>
          </div>

          <div className="stage" role="img" aria-label={c.stageLabel}>
            <div className="rig">
              <div className="layer l-google"><span className="tagline">{c.tags[0]}</span><div className="card g">
                <div className="bar"><i /><span className="typed">{c.query}</span></div>
                <div className="res"><small>{c.domain}</small><b>{c.gTitle}</b><p>{c.gDesc}</p></div>
                <div className="ai"><b>{c.gAiTitle}</b><br />{c.gAi}</div>
              </div></div>

              <div className="layer l-site"><span className="tagline">{c.tags[1]}</span><div className="card site">
                <div className="chrome"><i /><i /><i /><span>{c.domain}</span></div>
                <div className="in">
                  <div><h4>{c.siteH}</h4><p>{c.siteP}</p><span className="buy">{c.buy}</span></div>
                  <div className="prod"><span>{c.price}</span></div>
                  <div className="row"><b /><b /><b /></div>
                </div>
              </div></div>

              <div className="layer l-wa"><span className="tagline">{c.tags[2]}</span><div className="card phone">
                <div className="wa-head"><i /><div>{c.brand}<small>{c.online}</small></div></div>
                <div className="wa-body">
                  <div className="msg in">{c.chat[0]}</div>
                  <div className="typing"><i /><i /><i /></div>
                  <div className="msg out"><span className="ia">{c.ia}</span>{c.chat[1]}</div>
                  <div className="msg in">{c.chat[2]}</div>
                  <div className="msg out"><span className="ia">{c.ia}</span>{c.chat[3]}</div>
                </div>
              </div></div>

              <div className="layer l-pix"><span className="tagline">{c.tags[3]}</span><div className="card pix">
                <div className="ok">✓</div><div><b>{c.paid}</b><small>{c.paidSub}</small></div>
              </div></div>

              <div className="layer l-dash on"><span className="tagline">{c.tags[4]}</span><div className="card dash">
                <small>{c.salesLabel}</small>
                <div className="num">{c.currency} <span className="sales">{c.to.toLocaleString(c.locale)}</span></div>
                <svg className="spark" viewBox="0 0 200 36" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 L25 26 L50 28 L75 20 L100 22 L125 14 L150 16 L175 8 L200 4" fill="none" stroke="#c7b18d" strokeWidth="2" /></svg>
                <div className="pills">{c.pills.map(p => <span key={p}>{p}</span>)}</div>
              </div></div>
            </div>
          </div>
        </div>

        <div className="timeline"><div className="wrap">
          <div className="tl-head"><span>{c.tlTitle}</span><b className="tc">00:16</b></div>
          <div className="track"><div className="fill" /></div>
          <div className="steps">{c.steps.map((s, i) => <div key={s} className={`step${i === 4 ? " on" : ""}`}><b>00:{String(i * 4).padStart(2, "0")}</b>{s}</div>)}</div>
        </div></div>
      </header>

      <div className="ticker" aria-hidden="true"><div>{[...c.ticker, ...c.ticker].map((t, i) => <span key={i}>{t}</span>)}</div></div>

      <section className="light"><div className="wrap">
        <div className="sec-head"><p className="eyebrow">{c.whoEyebrow}</p><h2>{c.whoH} <em>{c.whoEm}</em></h2></div>
        <div className="who">
          {c.who.map(w => { const p = byslug(w.ex); const sol = solutions.find(x => x.id === w.sol); return (
            <article key={w.h}><h3>{w.h}</h3><p>{w.p}</p><ul>{w.li.map(l => <li key={l}>{l}</li>)}</ul>
              <p className="ex">{c.live} <Link href={caseUrl(p.slug, lang)}>{p.name}</Link></p>
              {sol && <p className="ex"><Link href={solUrl(sol, lang)}>{solCopy(sol, lang).h1}</Link></p>}</article>
          ) })}
        </div>
      </div></section>

      <section className="light how"><div className="wrap">
        <div className="sec-head"><p className="eyebrow">{c.howEyebrow}</p><h2>{c.howH} <em>{c.howEm}</em></h2></div>
        <div className="flow">{c.how.map(([k, h, p]) => <article key={k}><span className="n">{k}</span><h3>{h}</h3><p>{p}</p></article>)}</div>
      </div></section>

      <section className="light proof"><div className="wrap">
        <div>
          <p className="eyebrow" style={{ color: "#77736b" }}>{c.proofEyebrow}</p>
          <h2><b>{n}</b> {c.proofH}</h2>
          <p>{c.proofP}</p>
          <div className="names">
            {NAMES.map(s => { const p = byslug(s); return <Link key={s} href={caseUrl(s, lang)}>{p.name}</Link> })}
            <Link href={`/${lang}/portfolio`}>{c.more(n - NAMES.length)}</Link>
          </div>
          <div className="ctas"><Link className="btn dark" href={`/${lang}/portfolio`}>{c.proofCta} ↗</Link></div>
        </div>
        <div className="fan">
          {FAN.map((s, i) => { const p = byslug(s); return (
            <figure key={s} className="shot"><Link href={caseUrl(s, lang)} aria-label={p.name}><div className="img"><Image src={shot(s)} alt={p.name} fill sizes="(max-width: 1080px) 60vw, 34vw" quality={75} className="object-cover object-top" priority={i === 0} /></div></Link><figcaption>{host(p.url)}</figcaption></figure>
          ) })}
        </div>
      </div></section>

      <section className="final"><div className="wrap">
        <h2>{c.finalH} <em>{c.finalEm}</em></h2>
        <div><p>{c.finalP}</p><a className="btn primary" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => Analytics.whatsappClick("machine_final")}>{c.finalCta} ↗</a></div>
      </div></section>
    </div>
  )
}
