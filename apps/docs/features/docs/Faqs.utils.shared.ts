import { createSerializer, parseAsArrayOf, parseAsString } from 'nuqs'

export const FAQS_CONTAINER_ID = 'sb-docs-faqs-container'
export const FAQS_DATA_ATTRIBUTES = {
  QUERY_ATTRIBUTE: 'data-sb-docs-faq',
  QUERY_VALUE_ENTRY: 'entry',
  CATEGORY_ATTRIBUTE: 'data-category',
  KEYWORDS_ATTRIBUTE: 'data-keywords',
}

export const faqsSearchParams = {
  search: parseAsString.withDefault(''),
  categories: parseAsArrayOf(parseAsString).withDefault([]),
}
export const serializeFaqsSearchParams = createSerializer(faqsSearchParams)
