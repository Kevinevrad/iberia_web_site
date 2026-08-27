/* ============================================
   Data Types — ready for future business content
   ============================================
   These types/interfaces will be used to structure
   services, projects, testimonials, and navigation.
*/

/** Navigation item */
export interface NavItem {
  label: string
  href: string
}

/** Service item */
export interface Service {
  id: string
  title: string
  description: string
  icon?: string
  features?: string[]
}

/** Project / Portfolio item */
export interface Project {
  id: string
  title: string
  description: string
  image?: string
  tags?: string[]
  url?: string
}

/** Testimonial */
export interface Testimonial {
  id: string
  name: string
  role?: string
  content: string
  avatar?: string
}

/** Contact form data */
export interface ContactFormData {
  name: string
  email: string
  subject?: string
  message: string
}

/** SEO metadata */
export interface SeoMeta {
  title: string
  description: string
  ogImage?: string
}