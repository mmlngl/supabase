import { AccordionContent, AccordionItem, AccordionTrigger, Badge } from 'ui'

import { type IFaq } from './Faqs.types'
import { FAQS_DATA_ATTRIBUTES } from './Faqs.utils.shared'

interface FaqEntryProps {
  faq: IFaq
}

export function FaqEntry({ faq }: FaqEntryProps) {
  return (
    <AccordionItem
      value={faq.id}
      data-sb-docs-faq={FAQS_DATA_ATTRIBUTES.QUERY_VALUE_ENTRY}
      data-category={faq.category}
      data-keywords={faq.keywords.join(',')}
    >
      <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
      <AccordionContent>
        <div className="flex flex-col gap-3">
          <p className="text-foreground-light">{faq.answer}</p>
          <Badge variant="default" className="self-start">
            {faq.category}
          </Badge>
        </div>
      </AccordionContent>
    </AccordionItem>
  )
}
