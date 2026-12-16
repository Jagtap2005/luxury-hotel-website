import { Outlet } from 'react-router-dom'
import { Footer } from '@/components/footer/Footer'
import { Navbar } from '@/components/navigation/Navbar'

export function MainLayout() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:border focus:border-[var(--color-bronze,#BF9270)] focus:bg-[var(--color-ivory,#FFEDDD)] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:tracking-wide focus:text-[var(--color-brown,#352820)] focus:shadow-md"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default MainLayout
