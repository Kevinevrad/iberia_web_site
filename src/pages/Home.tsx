import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import Section from '@/components/ui/Section'
import Container from '@/components/ui/Container'

/**
 * Home page — placeholder.
 * Content will be developed when the business content is defined.
 */
function Home() {
  useDocumentTitle('Accueil')

  return (
    <>
      <Section id="hero" className="min-h-[80svh] flex items-center">
        <Container>
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Hero Section
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Welcome to the site. Content will be added here.
            </p>
          </div>
        </Container>
      </Section>

      <Section id="features" background="muted">
        <Container>
          <p className="text-center text-muted-foreground">
            Future sections will be added here.
          </p>
        </Container>
      </Section>
    </>
  )
}

export default Home