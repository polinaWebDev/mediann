'use client'

import * as React from 'react'
import { SearchPostsForm } from './search-posts-form'
import { SearchPostsResults } from './search-posts-results'
import { useSearchPostsState } from '../model'

export const SearchPosts: React.FC = () => {
  const {
    filters,
    updateQuery,
    clearSearch,
    posts,
    isLoading,
    isSearching,
    error,
    hasResults,
    totalCount,
  } = useSearchPostsState()

  return (
    <div className="space-y-6">
      <SearchPostsForm
        query={filters.query}
        onQueryChange={updateQuery}
        onClear={clearSearch}
        isLoading={isLoading}
      />

      <SearchPostsResults
        posts={posts}
        isLoading={isLoading}
        isSearching={isSearching}
        error={error}
        hasResults={hasResults}
        totalCount={totalCount}
        query={filters.query}
      />
    </div>
  )
}
