import { getPostsById, Post } from '@/shared/api'

export async function getPostById(id: string): Promise<Post | null> {
  try {
    const res = await getPostsById({ path: { id } })
    if (!res.data) return null
    return res.data
  } catch (e) {
    console.error(e)
    return null
  }
}
