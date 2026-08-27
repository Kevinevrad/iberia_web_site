import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import Section from '@/components/ui/Section'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

/**
 * Services page — placeholder.
 * Content will be developed when the business content is defined.
 */
function Services() {
  useDocumentTitle('Services')

  return (
    <Section id="services">
      <Container>
        <SectionHeading
          title="Services"
          subtitle="Content will be added here."
        />
      </Container>
    </Section>
  )
}

export default Services