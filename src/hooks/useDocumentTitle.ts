import { useEffect } from 'react'
import { SITE_NAME, DEFAULT_SEO } from '@/lib/constants'

/**
 * Hook to set the document title for SEO.
 * Prepares the architecture so each page can have its own metadata.
 *
 * @param title - Page-specific title (without site name suffix)
 */
export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : DEFAULT_SEO.title

    document.title = fullTitle

    // Update meta description — can be extended later
    // for page-specific descriptions
    const metaDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (metaDescription) {
      metaDescription.content = DEFAULT_SEO.description
    }
  }, [title])
}