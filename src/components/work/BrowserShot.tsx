"use client"

import Image from "next/image"
import { useState } from "react"
import { host, shot } from "@/lib/work"

type Props = {
  slug: string
  name: string
  url: string
  accent: string
  sizes: string
  priority?: boolean
  dark?: boolean
  className?: string
}

/** Quadro de navegador com a captura real do site; se a captura faltar, mostra um pôster da marca. */
export function BrowserShot({ slug, name, url, accent, sizes, priority, dark, className = "" }: Props) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`overflow-hidden rounded-[14px] border ${dark ? "border-white/12 bg-[#1b1b18]" : "border-[#11110f]/10 bg-white"} shadow-[0_40px_90px_-30px_rgba(17,17,15,.55)] ${className}`}>
      <div className={`flex h-7 items-center gap-1.5 px-3 ${dark ? "bg-[#23231f]" : "bg-[#ece8df]"}`}>
        <span className="h-2 w-2 rounded-full bg-[#e06c5a]" /><span className="h-2 w-2 rounded-full bg-[#e5b94e]" /><span className="h-2 w-2 rounded-full bg-[#62b36b]" />
        <span className={`ml-2 truncate rounded-full px-2.5 py-0.5 text-[9px] tracking-wide ${dark ? "bg-white/8 text-white/55" : "bg-white/80 text-[#625e56]"}`}>{host(url)}</span>
      </div>
      <div className="relative aspect-[16/10]" style={{ background: `radial-gradient(120% 90% at 20% 10%, ${accent}33, transparent 70%)` }}>
        {failed ? (
          <div className="absolute inset-0 flex items-end p-5" style={{ background: `radial-gradient(120% 90% at 20% 10%, ${accent}, #11110f 75%)` }}>
            <span className="font-editorial text-3xl leading-none text-white">{name}</span>
          </div>
        ) : (
          <Image src={shot(slug)} alt={`${name} — site no ar em ${host(url)}`} fill sizes={sizes} quality={75} priority={priority} className="object-cover object-top" onError={() => setFailed(true)} />
        )}
      </div>
    </div>
  )
}

/** Moldura de celular com a captura mobile. */
export function PhoneShot({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <div className={`overflow-hidden rounded-[26px] border-[5px] border-[#11110f] bg-[#11110f] shadow-[0_30px_70px_-20px_rgba(17,17,15,.6)] ${className}`}>
      <div className="relative aspect-[9/19.5]">
        <Image src={shot(slug, "m")} alt={`${name} no celular`} fill sizes="200px" quality={75} className="object-cover object-top" onError={() => setFailed(true)} />
      </div>
    </div>
  )
}
