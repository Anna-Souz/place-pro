"use client"

import { useState, useEffect, useMemo } from "react"

interface UseSearchOptions<T> {
  data: T[]
  searchFields: (keyof T)[]
  filterFn?: (item: T, filters: Record<string, any>) => boolean
}

export function useSearch<T>({ data, searchFields, filterFn }: UseSearchOptions<T>) {
  const [query, setQuery] = useState("")
  const [filters, setFilters] = useState<Record<string, any>>({})
  const [debouncedQuery, setDebouncedQuery] = useState("")

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query)
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  const filteredData = useMemo(() => {
    let results = data

    // Apply text search
    if (debouncedQuery.trim()) {
      results = results.filter((item) =>
        searchFields.some((field) => {
          const value = item[field]
          if (typeof value === "string") {
            return value.toLowerCase().includes(debouncedQuery.toLowerCase())
          }
          if (Array.isArray(value)) {
            return value.some((v) => typeof v === "string" && v.toLowerCase().includes(debouncedQuery.toLowerCase()))
          }
          return false
        }),
      )
    }

    // Apply filters
    if (filterFn) {
      results = results.filter((item) => filterFn(item, filters))
    }

    return results
  }, [data, debouncedQuery, filters, searchFields, filterFn])

  return {
    query,
    setQuery,
    filters,
    setFilters,
    filteredData,
    isSearching: query !== debouncedQuery,
  }
}
