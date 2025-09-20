import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui/organisms/card'
import { Post } from '@/shared/api'
import Link from 'next/link'
import { prefetchPost } from '@/entities/posts'

export default function PostCard({ id, title, body }: Post) {
  return (
    <Link href={`/post/${id}`} onMouseEnter={() => prefetchPost(id.toString())}>
      <Card className="transition hover:scale-[1.02]">
        <CardHeader>
          <CardDescription>Post ID: {id}</CardDescription>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          {body.length > 100 ? body.slice(0, 100) + '...' : body}
        </CardContent>
      </Card>
    </Link>
  )
}
