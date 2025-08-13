import * as React from 'react'
import { cn } from '@/lib/utils'

export function ToggleGroup({
  type,
  value,
  onValueChange,
  className,
  children
}: {
  type: 'single'
  value: string
  onValueChange: (v: string) => void
  className?: string
  children: React.ReactNode
}) {
  const ctx = { value, onValueChange }
  return (
    <div className={cn('flex flex-wrap gap-1', className)}>
      {React.Children.map(children as any, (child: any) =>
        React.cloneElement(child, { __ctx: ctx })
      )}
    </div>
  )
}

export function ToggleGroupItem({ value, className, children, __ctx }: any) {
  const active = __ctx?.value === value

  const handleClick = () => {
    __ctx?.onValueChange(value)
  }

  const handleTouchEnd: React.TouchEventHandler<HTMLButtonElement> = (e) => {
    // Prevent ghost double-tap on some mobile browsers
    e.preventDefault()
    __ctx?.onValueChange(value)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      __ctx?.onValueChange(value)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      aria-pressed={active}
      aria-label={`Filter by letter ${value}`}
      className={cn(
        // Interaction: click reliably, no selection, no 300ms delay; pointer stable across children
        'px-2 h-9 rounded-md border text-sm select-none touch-manipulation outline-none',
        'cursor-pointer [&_*]:cursor-pointer',
        active ? 'bg-muted' : 'hover:bg-muted',
        className
      )}
    >
      {children}
    </button>
  )
}
