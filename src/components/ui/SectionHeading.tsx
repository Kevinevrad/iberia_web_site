import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  // TODO: Will be used for section descriptions
  children?: ReactNode
  className?: string
  // TODO: Will be used for additional styling
  align?: 'left' | 'center'
}

/**
 * Reusable section heading component.
 * Prepared for future use with Motion animations.
 */
function SectionHeading({
  title,
  subtitle,
  children,
  className,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-12 max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-muted-foreground">
          {subtitle}
        </p>
      )}
      {children}
    </div>
  )
}

export default SectionHeading