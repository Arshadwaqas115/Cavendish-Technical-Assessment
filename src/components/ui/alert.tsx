import * as React from 'react'
import { cn } from '@/lib/utils'

export function Alert({ className, variant = 'default', ...props }: React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'destructive' }) {
  return (
    <div
      role="alert"
      className={cn(
        'w-full rounded-lg border p-4 text-sm',
        variant === 'destructive' && 'border-red-500/40 text-red-600',
        className
      )}
      {...props}
    />
  )
}

export function AlertTitle(props: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h5 className="font-semibold mb-1" {...props} />
}

export function AlertDescription(props: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className="opacity-90" {...props} />
}
