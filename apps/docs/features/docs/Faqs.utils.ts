import { cache } from 'react'
import { z } from 'zod'

import { FAQS } from './Faqs.data'
import { FAQ_CATEGORIES, FaqSchema, type FaqCategory, type IFaq } from './Faqs.types'

/**
 * Fetches all FAQ entries.
 *
 * TODO: There is no FAQs API yet. Once one exists, replace the body of this
 * function with a fetch against it, e.g.:
 *
 * ```ts
 * const res = await fetch(`${API_URL}/faqs`, { next: { revalidate: 3600 } })
 * const json = await res.json()
 * return z.array(FaqSchema).parse(json)
 * ```
 *
 * The rest of the page (filtering, rendering) doesn't need to change, since
 * it only depends on the `IFaq[]` shape returned here.
 */
async function getAllFaqsInternal(): Promise<IFaq[]> {
  return z.array(FaqSchema).parse(FAQS)
}
export const getAllFaqs = cache(getAllFaqsInternal)

/**
 * Returns the list of FAQ categories that have at least one entry, in the
 * canonical order defined by `FAQ_CATEGORIES`.
 */
async function getAllFaqCategoriesInternal(): Promise<FaqCategory[]> {
  const entries = await getAllFaqs()
  const categoriesInUse = new Set(entries.map((entry) => entry.category))
  return FAQ_CATEGORIES.filter((category) => categoriesInUse.has(category))
}
export const getAllFaqCategories = cache(getAllFaqCategoriesInternal)
