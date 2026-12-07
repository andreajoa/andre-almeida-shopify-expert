import data from "@/data/solutions.json"
import type { Lang } from "@/lib/work"

type Copy = { slug: string; h1: string; meta: string; answer: string; for: string[]; includes: string[]; faq: { q: string; a: string }[] }
export type Solution = { id: string; proof: string[]; pt: Copy; en: Copy }

export const solutions = data.solutions as Solution[]
export const solCopy = (s: Solution, lang: Lang) => (lang === "en" ? s.en : s.pt)
export const solUrl = (s: Solution, lang: Lang) => `/${lang}/solutions/${solCopy(s, lang).slug}`
export const findSolution = (lang: Lang, slug: string) => solutions.find(s => solCopy(s, lang).slug === slug)
/** Solução mais próxima de um projeto do portfólio (para links cruzados). */
export const solutionsForProject = (projectSlug: string) => solutions.filter(s => s.proof.includes(projectSlug))
