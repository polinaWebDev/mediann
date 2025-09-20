import { Card, CardContent } from '@/shared/ui/organisms/card.tsx'
import { Skeleton } from '@/shared/ui/atoms/skeleton.tsx'

export const PostCardSkeleton = () => (
  <Card>
    <CardContent>
      <Skeleton className="mb-2 h-4 w-3/4" />
      <Skeleton className="mb-1 h-4 w-full" />
      <Skeleton className="h-3 w-2/3" />
    </CardContent>
  </Card>
)
