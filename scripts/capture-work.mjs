// Captura as telas reais dos projetos do portfólio (roda só no GitHub Actions).
// Saída: public/work/<slug>.webp (1440x900) e public/work/<slug>-m.webp (390x844 @2x).
import { readFileSync, mkdirSync } from "node:fs"
import { chromium } from "playwright"
import sharp from "sharp"

const { projects } = JSON.parse(readFileSync("src/data/work.json", "utf8"))
const only = process.env.ONLY ? process.env.ONLY.split(",") : null
mkdirSync("public/work", { recursive: true })

const hide = `[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=CookieBanner],[id*=onetrust],iframe[title*=chat i],[class*=whatsapp-float i],[class*=intercom]{display:none!important}`
const browser = await chromium.launch()
const fails = []
for (const p of projects) {
  if (only && !only.includes(p.slug)) continue
  for (const v of [
    { suffix: "", viewport: { width: 1440, height: 900 }, scale: 1, out: 1440, mobile: false },
    { suffix: "-m", viewport: { width: 390, height: 844 }, scale: 2, out: 600, mobile: true },
  ]) {
    const ctx = await browser.newContext({ viewport: v.viewport, deviceScaleFactor: v.scale, isMobile: v.mobile, hasTouch: v.mobile, locale: "pt-BR", userAgent: v.mobile ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1" : undefined })
    const page = await ctx.newPage()
    try {
      await page.goto(p.shotUrl || p.url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => page.waitForLoadState("load"))
      await page.addStyleTag({ content: hide }).catch(() => {})
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.waitForTimeout(4500)
      // Fecha pop-ups, boas-vindas e avisos: Esc, botões de fechar e remoção de camadas fixas que cobrem a tela.
      await page.keyboard.press("Escape").catch(() => {})
      await page.evaluate(() => {
        const vw = innerWidth, vh = innerHeight
        document.querySelectorAll('[role=dialog],[aria-modal=true],dialog[open]').forEach(el => el.remove())
        for (const el of document.querySelectorAll("body *")) {
          const cs = getComputedStyle(el)
          if (cs.position !== "fixed" && cs.position !== "sticky") continue
          const r = el.getBoundingClientRect()
          const covers = r.width * r.height > vw * vh * 0.25
          const bottomBar = cs.position === "fixed" && r.top > vh * 0.55 && r.width > vw * 0.5
          const isNav = r.top <= 1 && r.height < 140
          if (!isNav && (covers || bottomBar)) el.remove()
        }
        document.documentElement.style.overflow = "auto"; document.body.style.overflow = "auto"
      }).catch(() => {})
      await page.waitForTimeout(600)
      const png = await page.screenshot({ type: "png" })
      await sharp(png).resize({ width: v.out }).webp({ quality: 78 }).toFile(`public/work/${p.slug}${v.suffix}.webp`)
      console.log("ok", p.slug + v.suffix)
    } catch (e) {
      fails.push(p.slug + v.suffix); console.error("FALHOU", p.slug + v.suffix, e.message)
    }
    await ctx.close()
  }
}
await browser.close()
if (fails.length) console.log("::warning::Sem captura:", fails.join(", "))
