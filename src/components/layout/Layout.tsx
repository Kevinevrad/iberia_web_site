import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import WhatsAppFloatingButton from './WhatsAppFloatingButton'

/**
 * Layout component wrapping all pages with Header and Footer.
 * Uses React Router's Outlet for nested route rendering.
 */
function Layout() {
  return (
    <>
      {/* Skip-link : accessible au clavier, masqué visuellement sinon */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Aller au contenu principal
      </a>
      <Header />
      <main id="main-content" role="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      {/* Bouton WhatsApp flottant — toutes les pages */}
      <WhatsAppFloatingButton />
    </>
  )
}

export default Layout