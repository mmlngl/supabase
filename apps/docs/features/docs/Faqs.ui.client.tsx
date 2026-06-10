'use client'

import { useBreakpoint } from 'common'
import { RotateCw, Search, X, ChevronDown } from 'lucide-react'
import { useQueryStates } from 'nuqs'
import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Button_Shadcn_, cn, Collapsible, CollapsibleContent, CollapsibleTrigger, Input } from 'ui'
import { MultiSelector } from 'ui-patterns/multi-select'
import ShimmeringLoader from 'ui-patterns/ShimmeringLoader'

import { type FaqCategory } from './Faqs.types'
import { FAQS_CONTAINER_ID, FAQS_DATA_ATTRIBUTES, faqsSearchParams } from './Faqs.utils.shared'

function useFaqsSearchState() {
  const [_state, _setState] = useQueryStates(faqsSearchParams)

  const setSelectedCategories = useCallback(
    (categories: string[]) => {
      _setState({
        categories: categories.length === 0 ? [] : categories,
      })
    },
    [_setState]
  )
  const setSearchState = useCallback(
    (search: string) => {
      _setState({
        search: search.length === 0 ? null : search,
      })
    },
    [_setState]
  )

  const reset = useCallback(() => {
    setSearchState('')
    setSelectedCategories([])
  }, [setSearchState, setSelectedCategories])

  return {
    selectedCategories: _state.categories,
    searchState: _state.search,
    setSelectedCategories,
    setSearchState,
    reset,
  }
}

function entryMatchesFilter(entry: HTMLElement, selectedCategories: string[], searchState: string) {
  const content = entry.textContent ?? ''
  const dataCategory = entry.getAttribute(FAQS_DATA_ATTRIBUTES.CATEGORY_ATTRIBUTE)
  const dataKeywords = entry.getAttribute(FAQS_DATA_ATTRIBUTES.KEYWORDS_ATTRIBUTE)?.split(',') ?? []

  const categoryMatch =
    selectedCategories.length === 0 ||
    (dataCategory !== null && selectedCategories.includes(dataCategory))
  const searchMatch =
    searchState === '' ||
    content.toLowerCase().includes(searchState.toLowerCase()) ||
    dataKeywords.some((keyword) => keyword.toLowerCase().includes(searchState.toLowerCase()))

  return categoryMatch && searchMatch
}

interface FaqsFilterProps {
  className?: string
  categories: FaqCategory[]
}

export function FaqsFilter(props: FaqsFilterProps) {
  return (
    <Suspense fallback={<ShimmeringLoader className="h-7 py-0" />}>
      <FaqsFilterMobileCollapsed {...props} />
    </Suspense>
  )
}

function FaqsFilterMobileCollapsed(props: FaqsFilterProps) {
  const isBelowSmallScreen = useBreakpoint('sm')
  const { selectedCategories, searchState } = useFaqsSearchState()

  const numberFiltersApplied =
    (selectedCategories.length > 0 ? 1 : 0) + (searchState ? 1 : 0)

  if (isBelowSmallScreen) {
    return (
      <Collapsible className="border-b">
        <CollapsibleTrigger className="group w-full pb-6 text-foreground-light">
          <div className="flex items-center justify-between gap-2">
            <span>Filters</span>
            <ChevronDown size={16} className="group-data-open:rotate-180 transition-transform" />
          </div>
          {numberFiltersApplied > 0 && (
            <div className="group-data-open:hidden text-sm text-left">
              {numberFiltersApplied} filter{numberFiltersApplied > 1 ? 's' : ''} applied
            </div>
          )}
        </CollapsibleTrigger>
        <CollapsibleContent className="flex flex-col gap-2">
          <FaqsFilterInternal {...props} />
        </CollapsibleContent>
      </Collapsible>
    )
  }

  return <FaqsFilterInternal {...props} />
}

function FaqsFilterInternal({ categories, className }: FaqsFilterProps) {
  const { selectedCategories, searchState, setSelectedCategories, setSearchState, reset } =
    useFaqsSearchState()

  const searchInputRef = useRef<HTMLInputElement | null>(null)

  return (
    <>
      <h2 className="sr-only">Search and filter</h2>
      <div className={cn('flex flex-wrap gap-2 items-center', className)}>
        <MultiSelector values={selectedCategories} onValuesChange={setSelectedCategories}>
          <MultiSelector.Trigger badgeLimit={1} className="w-48" label="Category" />
          <MultiSelector.Content>
            <MultiSelector.List>
              {categories.map((category) => (
                <MultiSelector.Item key={`category-${category}`} value={category}>
                  {category}
                </MultiSelector.Item>
              ))}
            </MultiSelector.List>
          </MultiSelector.Content>
        </MultiSelector>
        <div className="relative">
          <Input
            id="faqs-search"
            ref={searchInputRef}
            type="text"
            placeholder="Search by keyword"
            className="pl-8 pr-8 h-[40px] w-60 rounded-md border-alternative placeholder:text-foreground-light"
            value={searchState}
            onChange={(e) => setSearchState(e.target.value)}
          />
          <Search
            aria-hidden
            className="absolute left-2 top-1/2 -translate-y-1/2 text-foreground-light"
            size={16}
          />
          {searchState && (
            <button
              className="absolute right-1 top-1/2 -translate-y-1/2 text-foreground-light border-alternative hover:border-stronger rounded-md p-1 transition-colors"
              onClick={() => {
                setSearchState('')
                searchInputRef.current?.focus()
              }}
            >
              <span className="sr-only">Clear search</span>
              <X size={16} />
            </button>
          )}
        </div>
        <Button_Shadcn_
          variant="outline"
          className="rounded-md text-foreground-light h-[40px] w-[40px] p-0"
          onClick={reset}
        >
          <RotateCw size={16} />
          <span className="sr-only">Reset filters</span>
        </Button_Shadcn_>
      </div>
    </>
  )
}

export function FaqsFilterEmptyState() {
  return (
    <Suspense>
      <FaqsFilterEmptyStateInternal />
    </Suspense>
  )
}

function FaqsFilterEmptyStateInternal() {
  const allEntries = useRef<HTMLElement[] | undefined>(undefined)
  const { selectedCategories, searchState, reset } = useFaqsSearchState()

  const [numberResults, setNumberResults] = useState<number | undefined>(undefined)

  useEffect(() => {
    const container = document.getElementById(FAQS_CONTAINER_ID)
    if (!container) return

    const entries = Array.from(
      container.querySelectorAll(
        `[${FAQS_DATA_ATTRIBUTES.QUERY_ATTRIBUTE}="${FAQS_DATA_ATTRIBUTES.QUERY_VALUE_ENTRY}"]`
      )
    ) as HTMLElement[]

    allEntries.current = entries
  }, [])

  useEffect(() => {
    if (!allEntries.current) return

    const numberEntries = allEntries.current.filter(
      (entry) => entry.style.display !== 'none'
    ).length
    setNumberResults(numberEntries)
  }, [searchState, selectedCategories])

  return numberResults === 0 ? (
    <span className="flex items-center gap-4 text-foreground-light">
      No FAQs found.
      <Button_Shadcn_ variant="outline" className="flex items-center gap-2" onClick={reset}>
        <RotateCw size={16} /> Reset filters
      </Button_Shadcn_>
    </span>
  ) : null
}

/**
 * This component is used to control the visibility of the list of FAQ
 * entries.
 *
 * Filtering is done with imperative DOM manipulation rather than mapping and
 * filtering the target list in React, in order to opt the full FAQ list into
 * server-side rendering.
 */
export function FaqsListController() {
  return (
    <Suspense>
      <FaqsListControllerInternal />
    </Suspense>
  )
}

function FaqsListControllerInternal() {
  const allEntries = useRef<HTMLElement[]>([])

  const { selectedCategories, searchState } = useFaqsSearchState()

  useEffect(() => {
    const container = document.getElementById(FAQS_CONTAINER_ID)
    if (!container) return

    const entries = Array.from(
      container.querySelectorAll(
        `[${FAQS_DATA_ATTRIBUTES.QUERY_ATTRIBUTE}="${FAQS_DATA_ATTRIBUTES.QUERY_VALUE_ENTRY}"]`
      )
    ) as HTMLElement[]
    allEntries.current = entries
  }, [])

  useEffect(() => {
    if (!searchState && selectedCategories.length === 0) {
      allEntries.current.forEach((entry) => {
        entry.style.removeProperty('display')
      })
    } else {
      allEntries.current.forEach((entry) => {
        if (entryMatchesFilter(entry, selectedCategories, searchState)) {
          entry.style.removeProperty('display')
        } else {
          entry.style.display = 'none'
        }
      })
    }
  }, [searchState, selectedCategories])

  return null
}
