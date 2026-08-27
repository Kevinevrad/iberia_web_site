import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ContainerProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'article' | 'main'
}

/**
 * Generic container component with max-width and responsive padding.
 * Reusable across all sections/pages.
 */
function Container({
  children,
  className,
  as: Tag = 'div',
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full max-w-(--container-max-width) px-(--container-padding)',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

export default Container