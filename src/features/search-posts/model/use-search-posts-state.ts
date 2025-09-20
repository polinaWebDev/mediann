'use client'

import { useState, useCallback } from 'react'
import {SearchFilters, useSearchPosts} from "@/entities/posts/model";

export const useSearchPostsState = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    sortBy: 'title',
    sortOrder: 'asc',
  })

  const searchResults = useSearchPosts({ filters })

  const updateQuery = useCallback((query: string) => {
    setFilters((prev) => ({ ...prev, query }))
  }, [])

  const updateSort = useCallback(
    (
      sortBy: SearchFilters['sortBy'],
      sortOrder: SearchFilters['sortOrder'],
    ) => {
      setFilters((prev) => ({ ...prev, sortBy, sortOrder }))
    },
    [],
  )

  const clearSearch = useCallback(() => {
    setFilters((prev) => ({ ...prev, query: '' }))
  }, [])

  return {
    filters,
    updateQuery,
    updateSort,
    clearSearch,
    ...searchResults,
  }
}
