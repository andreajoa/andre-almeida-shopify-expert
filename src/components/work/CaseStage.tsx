"use client"

import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { BrowserShot, PhoneShot } from "@/components/work/BrowserShot"

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Palco 3D da página do projeto: o site entra inclinado e se endireita, o celular flutua à frente. */
export function CaseStage({ slug, name, url, accent }: { slug: string; name: string; url: string; accent: string }) {
  const root = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(frame.current, { rotationX: 32, y: 140, scale: 0.86, opacity: 0, duration: 1.6, ease: "expo.out", delay: 0.15 })
      gsap.from(".stage-phone", { y: 200, rotationY: -30, opacity: 0, duration: 1.6, ease: "expo.out", delay: 0.45 })
      gsap.to(".stage-phone", { y: -70, ease: "none", scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom top", scrub: true } })
      const rx = gsap.quickTo(frame.current, "rotationX", { duration: 1, ease: "power3.out" })
      const ry = gsap.quickTo(frame.current, "rotationY", { duration: 1, ease: "power3.out" })
      const move = (e: PointerEvent) => { rx((e.clientY / window.innerHeight - 0.5) * -6); ry((e.clientX / window.innerWidth - 0.5) * 9) }
      window.addEventListener("pointermove", move)
      return () => window.removeEventListener("pointermove", move)
    })
  }, { scope: root })

  return (
    <div ref={root} className="relative mx-auto mt-16 max-w-[1200px] pb-10 [perspective:1800px] md:mt-20">
      <div ref={frame} className="work-3d relative">
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="block">
          <BrowserShot slug={slug} name={name} url={url} accent={accent} sizes="(max-width: 1240px) 94vw, 1200px" priority dark />
        </a>
      </div>
      <PhoneShot slug={slug} name={name} className="stage-phone absolute -bottom-4 right-2 w-[22%] min-w-[110px] max-w-[230px] sm:right-[-2%]" />
    </div>
  )
}
