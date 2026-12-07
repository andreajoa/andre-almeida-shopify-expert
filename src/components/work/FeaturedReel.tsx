"use client"

import Link from "next/link"
import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { BrowserShot, PhoneShot } from "@/components/work/BrowserShot"
import { copyOf, host, sectors, type Lang, type WorkProject } from "@/lib/work"

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Projetos em destaque: cada site entra em 3D conforme a rolagem, com o celular em outra profundidade. */
export function FeaturedReel({ lang, items }: { lang: Lang; items: WorkProject[] }) {
  const root = useRef<HTMLElement>(null)
  const isPt = lang !== "en"

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".reel-row").forEach((row, i) => {
        const dir = i % 2 === 0 ? 1 : -1
        const st = { trigger: row, start: "top bottom", end: "center center", scrub: 0.8 }
        gsap.fromTo(row.querySelector(".reel-frame"), { rotationX: 24, rotationY: -14 * dir, y: 120, scale: 0.88 }, { rotationX: 0, rotationY: 0, y: 0, scale: 1, ease: "none", scrollTrigger: st })
        gsap.fromTo(row.querySelector(".reel-phone"), { y: 260, rotationY: 20 * dir, opacity: 0 }, { y: 0, rotationY: 0, opacity: 1, ease: "none", scrollTrigger: st })
        gsap.fromTo(row.querySelector(".reel-num"), { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: st })
        gsap.from(row.querySelectorAll(".reel-text > *"), { y: 30, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: row, start: "top 70%" } })
      })
    })
  }, { scope: root })

  const glare = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`)
    e.currentTarget.style.setProperty("--gy", `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <section ref={root} className="border-t border-[#d4cec2] bg-[#f2efe8] px-5 py-24 text-[#11110f] sm:px-8 md:py-36 lg:px-10 xl:px-14">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-8 lg:grid-cols-[.35fr_.65fr] lg:gap-16">
          <p className="text-[10px] font-semibold tracking-[.2em] text-[#77736b]">{isPt ? "01 / EM DESTAQUE" : "01 / FEATURED"}</p>
          <h2 className="max-w-5xl font-editorial text-[clamp(2.8rem,6vw,6rem)] leading-[.94] tracking-[-.045em]">
            {isPt ? "Produtos inteiros, não só telas." : "Whole products, not just screens."} <span className="italic text-[#5f6559]">{isPt ? "Cada um resolve um problema real." : "Each one solves a real problem."}</span>
          </h2>
        </div>

        <div className="mt-20 space-y-32 md:mt-28 md:space-y-44">
          {items.map((p, i) => {
            const c = copyOf(p, lang)
            const flip = i % 2 === 1
            return (
              <article key={p.slug} className="reel-row grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <div className={`relative [perspective:1600px] lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                  <span aria-hidden className={`reel-num pointer-events-none absolute -top-16 font-editorial text-[clamp(6rem,14vw,13rem)] leading-none text-[#11110f]/[.06] ${flip ? "right-0" : "left-0"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <div className="reel-frame work-3d relative" onPointerMove={glare}>
                    <Link href={`/${lang}/portfolio/${p.slug}`} aria-label={p.name} className="relative block">
                      <BrowserShot slug={p.slug} name={p.name} url={p.url} accent={p.accent} sizes="(max-width: 1024px) 92vw, 58vw" />
                      <span aria-hidden className="work-glare pointer-events-none absolute inset-0 rounded-[14px]" />
                    </Link>
                    <PhoneShot slug={p.slug} name={p.name} className={`reel-phone absolute -bottom-10 hidden w-[19%] min-w-[120px] sm:block ${flip ? "-left-6" : "-right-6"}`} />
                  </div>
                </div>
                <div className={`reel-text lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <p className="text-[9px] font-semibold uppercase tracking-[.16em]" style={{ color: p.accent }}>{sectors[p.sector][isPt ? "pt" : "en"]} · {host(p.url)}</p>
                  <h3 className="mt-4 font-editorial text-5xl leading-none tracking-[-.04em] sm:text-6xl">{p.name}</h3>
                  <p className="mt-3 text-sm font-medium text-[#5f6559]">{c.kind}</p>
                  <p className="mt-6 max-w-xl text-base leading-8 text-[#625e56]">{c.summary}</p>
                  <ul className="mt-7 space-y-2.5 border-t border-[#d4cec2] pt-6">
                    {c.built.slice(0, 3).map(b => <li key={b} className="flex gap-3 text-sm leading-6 text-[#3d3a34]"><span className="mt-2.5 h-px w-4 shrink-0 bg-[#c7b18d]" />{b}</li>)}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#11110f] px-6 text-[10px] font-semibold uppercase tracking-[.14em] text-white transition hover:bg-[#2a2925]">{isPt ? "Abrir o site no ar" : "Open the live site"}<ArrowUpRight className="h-4 w-4" /></a>
                    <Link href={`/${lang}/portfolio/${p.slug}`} className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#11110f]/25 px-6 text-[10px] font-semibold uppercase tracking-[.14em] transition hover:bg-white/60">{isPt ? "Como foi feito" : "How it was built"}<ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
