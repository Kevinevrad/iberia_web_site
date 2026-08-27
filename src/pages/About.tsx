import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import Section from '@/components/ui/Section'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

/**
 * About page — placeholder.
 * Content will be developed when the business content is defined.
 */
function About() {
  useDocumentTitle('À propos')

  return (
    <Section id="about">
      <Container>
        <SectionHeading
          title="À propos"
          subtitle="Content will be added here."
        />
      </Container>
    </Section>
  )
}

export default About