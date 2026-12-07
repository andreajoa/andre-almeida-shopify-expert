"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ArrowUpRight } from "lucide-react"
import { BrowserShot } from "@/components/work/BrowserShot"
import { copyOf, host, projects, sectors, type Lang } from "@/lib/work"

gsap.registerPlugin(useGSAP)

type SectorKey = keyof typeof sectors

/** Índice completo com filtro por setor e cartões que inclinam em 3D com o ponteiro. */
export function WorkIndex({ lang }: { lang: Lang }) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<SectorKey | "all">("all")
  const isPt = lang !== "en"
  const list = active === "all" ? projects : projects.filter(p => p.sector === active)
  const keys = Object.keys(sectors) as SectorKey[]

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".idx-card", { y: 50, rotationX: 18, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.045, transformPerspective: 900 })
    })
  }, { scope: root, dependencies: [active] })

  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${y * -8}deg) rotateY(${x * 10}deg) translateY(-4px)`
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`)
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`)
  }
  const reset = (e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.transform = "" }

  return (
    <section id="work-index" className="scroll-mt-24 border-t border-[#d4cec2] bg-[#f2efe8] px-5 py-24 text-[#11110f] sm:px-8 md:py-32 lg:px-10 xl:px-14">
      <div ref={root} className="mx-auto max-w-[1600px]">
        <div className="grid gap-8 lg:grid-cols-[.35fr_.65fr] lg:gap-16">
          <p className="text-[10px] font-semibold tracking-[.2em] text-[#77736b]">{isPt ? "03 / TODOS OS PROJETOS" : "03 / EVERY PROJECT"}</p>
          <div>
            <h2 className="max-w-5xl font-editorial text-[clamp(2.6rem,5vw,5.2rem)] leading-[.95] tracking-[-.045em]">{isPt ? `${projects.length} projetos. Todos com link.` : `${projects.length} projects. All of them live.`}</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#625e56]">{isPt ? "Filtre por setor, abra a página de cada projeto para ver o que foi construído, ou vá direto ao site." : "Filter by industry, open each project page to see what was built, or go straight to the site."}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label={isPt ? "Filtrar por setor" : "Filter by industry"}>
          {(["all", ...keys] as const).map(k => {
            const n = k === "all" ? projects.length : projects.filter(p => p.sector === k).length
            const on = active === k
            return (
              <button key={k} type="button" role="tab" aria-selected={on} onClick={() => setActive(k)} className={`rounded-full border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[.12em] transition ${on ? "border-[#11110f] bg-[#11110f] text-white" : "border-[#11110f]/20 hover:border-[#11110f]/50"}`}>
                {k === "all" ? (isPt ? "Todos" : "All") : sectors[k][isPt ? "pt" : "en"]} <span className={on ? "text-white/55" : "text-[#8a857b]"}>{n}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
          {list.map(p => {
            const c = copyOf(p, lang)
            return (
              <article key={p.slug} className="idx-card">
                <div onPointerMove={tilt} onPointerLeave={reset} className="relative transition-transform duration-300 ease-out will-change-transform">
                  <Link href={`/${lang}/portfolio/${p.slug}`} aria-label={p.name} className="block">
                    <BrowserShot slug={p.slug} name={p.name} url={p.url} accent={p.accent} sizes="(max-width: 640px) 92vw, (max-width: 1280px) 46vw, 31vw" />
                    <span aria-hidden className="work-glare pointer-events-none absolute inset-0 rounded-[14px]" />
                  </Link>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold uppercase tracking-[.15em] text-[#a08967]">{sectors[p.sector][isPt ? "pt" : "en"]}</p>
                    <h3 className="mt-2 font-editorial text-3xl leading-none tracking-[-.03em]"><Link href={`/${lang}/portfolio/${p.slug}`} className="hover:underline">{p.name}</Link></h3>
                    <p className="mt-2 text-sm leading-6 text-[#666259]">{c.kind}</p>
                  </div>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${isPt ? "Abrir" : "Open"} ${host(p.url)}`} className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#11110f]/20 transition hover:bg-[#11110f] hover:text-white"><ArrowUpRight className="h-4 w-4" /></a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
