import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import Section from '@/components/ui/Section'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

/**
 * Contact page — placeholder.
 * Form will be built later using React Hook Form + Zod.
 */
function Contact() {
  useDocumentTitle('Contact')

  return (
    <Section id="contact">
      <Container>
        <SectionHeading
          title="Contact"
          subtitle="Contact form will be built here."
        />
      </Container>
    </Section>
  )
}

export default Contact