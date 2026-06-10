import { z } from 'zod'

export const FAQ_CATEGORIES = [
  'Account & Billing',
  'Auth',
  'Database',
  'Storage',
  'Realtime',
  'Edge Functions',
  'AI & Vectors',
  'Platform & Projects',
  'Security',
  'Local Development & CLI',
] as const

export const FaqCategorySchema = z.enum(FAQ_CATEGORIES)

export type FaqCategory = z.infer<typeof FaqCategorySchema>

export const FaqSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
  category: FaqCategorySchema,
  keywords: z.array(z.string()),
})

export type IFaq = z.infer<typeof FaqSchema>
