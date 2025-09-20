import * as React from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

interface ErrorMessageProps {
  title?: string
  message: string
  className?: string
  variant?: 'default' | 'destructive'
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title = 'Ошибка',
  message,
  className,
  variant = 'destructive',
}) => {
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-lg border p-4',
        variant === 'destructive'
          ? 'border-destructive/50 text-destructive'
          : 'border-border',
        className,
      )}
    >
      <AlertCircle className="h-5 w-5 shrink-0" />
      <div className="space-y-1">
        <h4 className="font-medium">{title}</h4>
        <p className="text-sm opacity-90">{message}</p>
      </div>
    </div>
  )
}
