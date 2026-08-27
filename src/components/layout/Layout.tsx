import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

/**
 * Layout component wrapping all pages with Header and Footer.
 * Uses React Router's Outlet for nested route rendering.
 */
function Layout() {
  return (
    <>
      <Header />
      <main id="main-content" role="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout