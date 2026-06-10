import Link from 'next/link'
import { type Metadata } from 'next'
import { Accordion } from 'ui'

import { FaqEntry } from '~/features/docs/Faqs.ui'
import {
  FaqsFilter,
  FaqsFilterEmptyState,
  FaqsListController,
} from '~/features/docs/Faqs.ui.client'
import { getAllFaqCategories, getAllFaqs } from '~/features/docs/Faqs.utils'
import { FAQS_CONTAINER_ID } from '~/features/docs/Faqs.utils.shared'
import { SidebarSkeleton } from '~/layouts/MainSkeleton'
import { PROD_URL } from '~/lib/constants'
import { getCustomContent } from '~/lib/custom-content/getCustomContent'

const { metadataTitle } = getCustomContent(['metadata:title'])

export default async function FaqsPage() {
  const faqs = await getAllFaqs()
  const categories = await getAllFaqCategories()

  return (
    <SidebarSkeleton hideSideNav className="w-full max-w-(--breakpoint-lg) mx-auto">
      <div className="py-8 px-5">
        <h1 className="text-4xl tracking-tight mb-7">Frequently Asked Questions</h1>
        <p className="text-lg text-foreground-light">
          Search or browse answers to common questions about Supabase products, billing, and the
          platform.
        </p>
        <hr className="my-7" aria-hidden />
        <FaqsFilter categories={categories} className="mb-8" />
        <FaqsListController />
        <FaqsFilterEmptyState />
        <div id={FAQS_CONTAINER_ID}>
          <h2 className="sr-only">Matching FAQs</h2>
          <Accordion type="multiple">
            {faqs.map((faq) => (
              <FaqEntry key={faq.id} faq={faq} />
            ))}
          </Accordion>
        </div>
        <hr className="my-7" aria-hidden />
        {/*
          TODO: This is the planned entry point for the Supabase AI assistant
          chat. Until that's available, point users at human support.
        */}
        <div className="rounded-lg border bg-surface-100 p-6 flex flex-col gap-2">
          <h2 className="text-base font-medium">Still have questions?</h2>
          <p className="text-foreground-light">
            Can&apos;t find what you&apos;re looking for?{' '}
            <Link href="/support" className="text-brand hover:underline">
              Contact support
            </Link>{' '}
            and we&apos;ll help you out.
          </p>
        </div>
      </div>
    </SidebarSkeleton>
  )
}

export const metadata: Metadata = {
  title: `${metadataTitle || 'Supabase'} | FAQs`,
  alternates: {
    canonical: `${PROD_URL}/guides/resources/faqs`,
  },
}
