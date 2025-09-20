'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/shared/ui/atoms/button'

export function BackButton() {
  const router = useRouter()

  return (
    <Button
      onClick={() => {
        if (window.history.length > 1) {
          router.back()
        } else {
          router.push('/')
        }
      }}
    >
      Назад
    </Button>
  )
}
