'use client'

import * as React from 'react'
import { SearchInput } from '@/shared/ui/molecules/search-input'

interface SearchPostsFormProps {
  query: string
  onQueryChange: (query: string) => void
  onSearch?: () => void
  onClear?: () => void
  isLoading?: boolean
}

export const SearchPostsForm: React.FC<SearchPostsFormProps> = ({
  query,
  onQueryChange,
  onSearch,
  onClear,
  isLoading,
}) => {
  return (
    <SearchInput
      value={query}
      onChange={onQueryChange}
      onSearch={onSearch}
      onClear={onClear}
      placeholder="Поиск по заголовку..."
      disabled={isLoading}
      className="w-full"
    />
  )
}
