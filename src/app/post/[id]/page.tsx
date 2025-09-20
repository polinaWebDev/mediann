import { notFound } from 'next/navigation'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui/organisms/card'
import { BackButton } from '@/shared/ui/atoms/back-button.tsx'
import { getPostById } from '@/entities/posts'

interface PostPageProps {
  params: { id: string }
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params
  const post = await getPostById(id)

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-4">
      {post ? (
        <Card className="shadow-lg transition-shadow hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">{post.title}</CardTitle>
            <CardDescription className="text-sm text-gray-500">
              Post ID: {post.id}
            </CardDescription>
          </CardHeader>
          <CardContent className="mt-2">{post.body}</CardContent>
        </Card>
      ) : (
        notFound()
      )}
      <BackButton />
    </div>
  )
}
