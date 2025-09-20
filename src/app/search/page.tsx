import { SearchPosts } from '@/features/search-posts/ui/search-posts.tsx'

export default function SearchPage() {
  return (
    <div className="container mx-auto max-w-6xl space-y-8 p-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Поиск постов</h1>
        <p className="text-muted-foreground">
          Найдите интересующие вас посты по заголовку
        </p>
      </div>
      <SearchPosts />
    </div>
  )
}
