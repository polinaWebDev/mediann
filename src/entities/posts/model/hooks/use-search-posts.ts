'use client'

import { useMemo } from 'react'
import { useDebounce } from '@/shared/lib/hooks/useDebounce'
import { Post, SearchFilters } from '@/entities/posts/model'
import { useGetPosts } from '@/entities/posts'

interface UseSearchPostsProps {
  filters: SearchFilters
  debounceMs?: number
}

export const useSearchPosts = ({
  filters,
  debounceMs = 300,
}: UseSearchPostsProps) => {
  const debouncedQuery = useDebounce(filters.query, debounceMs)
  const { posts, isLoading, error } = useGetPosts()

  const filteredPosts = useMemo(() => {
    if (!posts || !debouncedQuery.trim()) {
      return posts || []
    }

    let filtered = posts.filter(
      (post: Post) =>
        post.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        post.body.toLowerCase().includes(debouncedQuery.toLowerCase()),
    )

    if (filters.sortBy) {
      filtered = filtered.sort((a, b) => {
        const aVal = a[filters.sortBy!]
        const bVal = b[filters.sortBy!]
        const multiplier = filters.sortOrder === 'desc' ? -1 : 1

        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return aVal.localeCompare(bVal) * multiplier
        }
        return ((aVal as number) - (bVal as number)) * multiplier
      })
    }

    return filtered
  }, [posts, debouncedQuery, filters.sortBy, filters.sortOrder])

  return {
    posts: filteredPosts,
    isLoading: isLoading && !debouncedQuery,
    isSearching: isLoading && Boolean(debouncedQuery),
    error,
    hasResults: filteredPosts.length > 0,
    totalCount: filteredPosts.length,
  }
}
