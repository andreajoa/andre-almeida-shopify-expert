"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { host, shot, type Lang, type WorkProject } from "@/lib/work"

gsap.registerPlugin(ScrollTrigger, useGSAP)

type Props = { lang: Lang; ring: WorkProject[]; stats: readonly (readonly [string, string])[]; whatsapp: string }

/** Topo do portfólio: anel 3D girando com os sites reais, manchete cinética e contadores. */
export function WorkOrbit({ lang, ring, stats, whatsapp }: Props) {
  const root = useRef<HTMLElement>(null)
  const tilt = useRef<HTMLDivElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const spin = useRef<HTMLDivElement>(null)
  const isPt = lang !== "en"
  const step = 360 / ring.length

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".orbit-word", { yPercent: 115, rotateX: -70, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.06 })
      gsap.from(".orbit-fade", { y: 24, opacity: 0, duration: 1, ease: "power3.out", delay: 0.5, stagger: 0.08 })
      gsap.timeline()
        .from(spin.current, { rotationY: 140, opacity: 0, duration: 2.2, ease: "expo.out" })
        .to(spin.current, { rotationY: -360, duration: 70, ease: "none", repeat: -1 })
      root.current?.querySelectorAll<HTMLElement>("[data-count]").forEach(el => {
        const end = Number(el.dataset.count)
        const o = { v: 0 }
        gsap.to(o, { v: end, duration: 1.8, ease: "power2.out", delay: 0.6, onUpdate: () => { el.textContent = String(Math.round(o.v)) } })
      })
      gsap.fromTo(scroll.current, { rotationX: -6, scale: 0.94, y: 0 }, { rotationX: 22, scale: 1.12, y: -60, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
      const rx = gsap.quickTo(tilt.current, "rotationX", { duration: 0.9, ease: "power3.out" })
      const ry = gsap.quickTo(tilt.current, "rotationY", { duration: 0.9, ease: "power3.out" })
      const move = (e: PointerEvent) => { rx((e.clientY / window.innerHeight - 0.5) * -10); ry((e.clientX / window.innerWidth - 0.5) * 16) }
      window.addEventListener("pointermove", move)
      return () => window.removeEventListener("pointermove", move)
    })
  }, { scope: root })

  const words = isPt ? ["Sites,", "lojas,", "SaaS", "e", "IA"] : ["Sites,", "stores,", "SaaS", "and", "AI"]

  return (
    <section ref={root} className="relative overflow-hidden bg-[#11110f] pt-32 text-white md:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_70%,rgba(199,177,141,.20),transparent_70%)]" />
      <div className="relative mx-auto max-w-[1600px] px-5 text-center sm:px-8 lg:px-10">
        <p className="orbit-fade text-[10px] font-semibold tracking-[.24em] text-[#c7b18d]">{isPt ? "PORTFÓLIO · DESENVOLVIDO POR ANDRÉ ALMEIDA" : "PORTFOLIO · BUILT BY ANDRE ALMEIDA"}</p>
        <h1 className="mx-auto mt-7 max-w-[1250px] font-editorial text-[clamp(3.1rem,8.4vw,8.6rem)] leading-[.9] tracking-[-.05em] [perspective:900px]">
          <span className="block overflow-hidden pb-2">{words.map(w => <span key={w} className="orbit-word mr-[.22em] inline-block">{w}</span>)}</span>
          <span className="block overflow-hidden pb-3 italic text-[#c7b18d]"><span className="orbit-word inline-block">{isPt ? "no ar, funcionando." : "live, and working."}</span></span>
        </h1>
        <p className="orbit-fade mx-auto mt-7 max-w-2xl text-base leading-8 text-white/62 sm:text-lg">
          {isPt
            ? `${stats[0][0]} projetos reais que eu desenvolvi, do design ao código, ao pagamento e à hospedagem. Clique em qualquer um e abra o site de verdade.`
            : `${stats[0][0]} real projects I built, from design to code, payments and hosting. Click any of them and open the actual site.`}
        </p>
        <div className="orbit-fade mt-9 flex flex-wrap justify-center gap-3">
          <a href="#work-index" className="inline-flex min-h-13 items-center gap-3 rounded-full bg-[#f2efe8] px-7 text-[10px] font-semibold uppercase tracking-[.14em] text-[#11110f]">{isPt ? "Ver todos os projetos" : "See every project"}<ArrowDown className="h-4 w-4" /></a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-3 rounded-full border border-white/25 px-7 text-[10px] font-semibold uppercase tracking-[.14em]">{isPt ? "Quero um projeto assim" : "I want one like this"}<ArrowUpRight className="h-4 w-4" /></a>
        </div>
      </div>

      <div className="relative mt-10 h-[380px] [perspective:1700px] sm:h-[460px] md:mt-6 md:h-[560px]" aria-label={isPt ? "Sites desenvolvidos por André Almeida" : "Sites built by Andre Almeida"}>
        <div ref={tilt} className="work-3d absolute inset-0">
          <div ref={scroll} className="work-3d absolute inset-0">
            <div className="work-3d absolute left-1/2 top-1/2 h-0 w-0 [--r:360px] [--w:190px] [transform:translateZ(calc(var(--r)*-1))] sm:[--r:500px] sm:[--w:250px] md:[--r:690px] md:[--w:330px]">
            <div ref={spin} className="work-3d absolute inset-0">
              {ring.map((p, i) => (
                <Link key={p.slug} href={`/${lang}/portfolio/${p.slug}`} className="group absolute left-0 top-0 block w-[var(--w)] [backface-visibility:hidden]" style={{ marginLeft: "calc(var(--w) / -2)", transform: `rotateY(${i * step}deg) translateZ(var(--r)) translateY(-50%)` }}>
                  <div className="overflow-hidden rounded-xl border border-white/12 bg-[#1b1b18] shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)] transition duration-500 group-hover:-translate-y-2 group-hover:border-[#c7b18d]/60">
                    <div className="flex h-5 items-center gap-1 bg-[#23231f] px-2"><span className="h-1.5 w-1.5 rounded-full bg-white/25" /><span className="h-1.5 w-1.5 rounded-full bg-white/25" /><span className="ml-1 truncate text-[8px] text-white/45">{host(p.url)}</span></div>
                    <div className="relative aspect-[16/10]" style={{ background: `radial-gradient(120% 90% at 20% 10%, ${p.accent}, #11110f 75%)` }}>
                      <Image src={shot(p.slug)} alt={p.name} fill sizes="330px" quality={75} priority={i < 4} className="object-cover object-top" />
                    </div>
                  </div>
                  <p className="mt-2 text-center text-[10px] font-semibold uppercase tracking-[.16em] text-white/55">{p.name}</p>
                </Link>
              ))}
            </div>
            </div>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#11110f] to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-4xl grid-cols-3 border-t border-white/12 px-5 pb-16 pt-8 sm:px-8">
        {stats.map(([value, label], i) => (
          <div key={label} className={`px-3 text-center ${i > 0 ? "border-l border-white/12" : ""}`}>
            <p className="font-editorial text-4xl leading-none text-[#f2efe8] sm:text-6xl"><span data-count={value}>{value}</span></p>
            <p className="mt-3 text-[9px] uppercase tracking-[.16em] text-white/45">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
