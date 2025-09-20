import { PostsList } from '@/features/PostsList'

export default function Home() {
  return (
    <>
      <h1 className="py-6 text-center">Это список каких-то постов</h1>
      <PostsList />
    </>
  )
}
