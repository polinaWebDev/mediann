'use client'

import * as React from 'react'
import { ErrorMessage } from '@/shared/ui/molecules/error-message'
import { EmptyState } from '@/shared/ui/molecules/empty-state'
import PostCard from '@/entities/posts/ui/PostCard.tsx'
import { PostCardSkeleton } from '@/entities/posts'
import { Post } from '@/shared/api'

interface SearchPostsResultsProps {
  posts: Post[]
  isLoading: boolean
  isSearching: boolean
  error: Error | null
  hasResults: boolean
  totalCount: number
  query: string
}

export const SearchPostsResults: React.FC<SearchPostsResultsProps> = ({
  posts,
  isLoading,
  isSearching,
  error,
  hasResults,
  totalCount,
  query,
}) => {
  if (error) {
    return (
      <ErrorMessage
        title="Ошибка поиска"
        message="Не удалось загрузить посты. Попробуйте обновить страницу."
      />
    )
  }

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <PostCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (query && !hasResults) {
    return (
      <EmptyState
        title="Ничего не найдено"
        description={`По запросу "${query}" не найдено ни одного поста. Попробуйте изменить поисковый запрос.`}
      />
    )
  }

  if (!query && posts.length === 0) {
    return (
      <EmptyState
        title="Введите поисковый запрос"
        description="Начните вводить текст для поиска постов по заголовку"
      />
    )
  }

  return (
    <div className="space-y-4">
      {query && hasResults && (
        <div className="text-muted-foreground text-sm">
          {isSearching
            ? 'Поиск...'
            : `Найдено ${totalCount} ${totalCount === 1 ? 'пост' : totalCount < 5 ? 'поста' : 'постов'}`}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            id={post.id}
            title={post.title}
            body={post.body}
          />
        ))}
      </div>
    </div>
  )
}
