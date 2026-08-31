import { useEffect } from 'react'
import { SITE_NAME, DEFAULT_SEO } from '@/lib/constants'

/**
 * Hook to set per-page SEO metadata (title + meta description).
 * @param title - Page-specific title (without site name suffix)
 * @param description - Optional page-specific meta description
 */
export function useDocumentTitle(title?: string, description?: string): void {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : DEFAULT_SEO.title

    document.title = fullTitle

    const metaDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (metaDescription) {
      metaDescription.content = description ?? DEFAULT_SEO.description
    }
  }, [title, description])
}