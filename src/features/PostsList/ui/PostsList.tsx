'use client'

import * as React from 'react'
import { PostCardSkeleton, useGetPosts } from '@/entities/posts'
import PostCard from '@/entities/posts/ui/PostCard'

export const PostsList: React.FC = () => {
  const { posts, isLoading, error } = useGetPosts()

  if (error) return <p>Error: {error.message}</p>

  console.log(posts?.map((post) => post.id))

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {isLoading
        ? Array.from({ length: 30 }).map((_, i) => <PostCardSkeleton key={i} />)
        : posts?.map((post) => (
            <PostCard
              key={post.id}
              title={post.title}
              body={post.body}
              id={post.id}
            />
          ))}
    </div>
  )
}
