import { useQuery } from '@tanstack/react-query'
import { getPostsOptions } from '@/shared/api'

export { getPosts } from '@/shared/api'

export const useGetPosts = () => {
  const postsQuery = useQuery({
    ...getPostsOptions(),
  })

  return {
    posts: postsQuery.data,
    isLoading: postsQuery.isPending,
    error: postsQuery.error,
  }
}
