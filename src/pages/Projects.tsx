import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import Section from '@/components/ui/Section'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

/**
 * Projects page — placeholder.
 * Content will be developed when the business content is defined.
 */
function Projects() {
  useDocumentTitle('Réalisations')

  return (
    <Section id="projects">
      <Container>
        <SectionHeading
          title="Réalisations"
          subtitle="Content will be added here."
        />
      </Container>
    </Section>
  )
}

export default Projects