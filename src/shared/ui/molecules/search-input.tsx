'use client'

import * as React from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/shared/ui/atoms/input'
import { Button } from '@/shared/ui/atoms/button'
import { cn } from '@/shared/lib/utils'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  onSearch?: () => void
  onClear?: () => void
  placeholder?: string
  className?: string
  disabled?: boolean
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      value,
      onChange,
      onSearch,
      onClear,
      placeholder = 'Поиск...',
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && onSearch) {
        onSearch()
      }
    }

    const handleClear = () => {
      onChange('')
      onClear?.()
    }

    return (
      <div className={cn('relative flex items-center gap-2', className)}>
        <div className="relative flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <Input
            ref={ref}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="pr-10 pl-10"
            disabled={disabled}
            name='search'
            {...props}
          />
          {value && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-1/2 right-1 h-8 w-8 -translate-y-1/2"
              onClick={handleClear}
              disabled={disabled}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Очистить</span>
            </Button>
          )}
        </div>
        {onSearch && (
          <Button
            onClick={onSearch}
            disabled={disabled || !value.trim()}
            size="default"
          >
            Поиск
          </Button>
        )}
      </div>
    )
  },
)
SearchInput.displayName = 'SearchInput'
