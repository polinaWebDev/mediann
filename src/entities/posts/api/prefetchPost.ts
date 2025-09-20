import { getQueryClient } from '@/shared/lib/get-query-client.ts'
import { getPostById } from '@/entities/posts/api/getPostById.ts'

export const prefetchPost = (postId: string) => {
  const queryClient = getQueryClient()
  queryClient.prefetchQuery({
    queryKey: ['post', postId],
    queryFn: () => getPostById(postId),
    staleTime: 10 * 60 * 1000,
  })
}
