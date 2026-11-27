import Footer from './Footer'
import Navbar from './Navbar'
import SkipLink from './SkipLink'

export default function RootLayout({ user = null, current, children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <Navbar user={user} current={current} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
