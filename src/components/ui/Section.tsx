import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
  background?: 'default' | 'muted' | 'primary'
}

const backgroundStyles: Record<string, string> = {
  default: 'bg-background',
  muted: 'bg-muted/30',
  primary: 'bg-primary/5',
}

/**
 * Generic section component with background variants and spacing.
 */
function Section({
  children,
  className,
  id,
  background = 'default',
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-16 md:py-24',
        backgroundStyles[background],
        className,
      )}
    >
      <div className="container mx-auto px-4">{children}</div>
    </section>
  )
}

export default Section