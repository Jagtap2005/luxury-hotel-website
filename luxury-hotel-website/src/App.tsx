import { lazy, Suspense, type ReactNode } from 'react'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { MainLayout } from '@/components/layout/MainLayout'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { HomePage } from '@/pages/Home/HomePage'

const BookingProvider = lazy(() =>
  import('@/context/BookingContext').then((module) => ({
    default: module.BookingProvider,
  })),
)
const RoomsPage = lazy(() => import('@/pages/Rooms/RoomsPage'))
const BookingPage = lazy(() => import('@/pages/Booking/BookingPage'))
const BookingReviewPage = lazy(() => import('@/pages/Booking/BookingReviewPage'))
const BookingConfirmationPage = lazy(() => import('@/pages/Booking/BookingConfirmationPage'))
const GalleryPage = lazy(() => import('@/pages/Gallery/GalleryPage'))
const FacilitiesPage = lazy(() => import('@/pages/Facilities/FacilitiesPage'))
const WeddingsEventsPage = lazy(() => import('@/pages/WeddingsEvents/WeddingsEventsPage'))
const ContactPage = lazy(() => import('@/pages/Contact/ContactPage'))

function RouteLoadingFallback() {
  return (
    <PageWrapper>
      <Container size="narrow" className="py-10 sm:py-16">
        <GlassPanel
          intensity="medium"
          padding="lg"
          rounded="xl"
          role="status"
          aria-live="polite"
          aria-label="Loading page"
          className="mx-auto max-w-xl text-center"
        >
          <div className="mx-auto flex flex-col items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--color-bronze,#BF9270)] motion-reduce:animate-none"
            />
            <p className="m-0 font-display text-xl font-medium text-[var(--color-brown,#352820)]">
              Preparing your sanctuary view…
            </p>
          </div>
        </GlassPanel>
      </Container>
    </PageWrapper>
  )
}

function BookingContextLayout() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <BookingProvider>
        <Outlet />
      </BookingProvider>
    </Suspense>
  )
}

function withRouteSuspense(element: ReactNode) {
  return <Suspense fallback={<RouteLoadingFallback />}>{element}</Suspense>
}

function NotFoundPage() {
  return (
    <PageWrapper>
      <Container size="narrow" className="py-4 sm:py-8">
        <GlassPanel padding="lg" rounded="xl" elevated className="text-center">
          <SectionHeading
            as="h1"
            align="center"
            eyebrow="404"
            title="Page Not Found"
            subtitle="The page you requested could not be found."
          />
          <div className="mt-8 flex justify-center">
            <Button to="/" variant="primary" size="md">
              Return Home
            </Button>
          </div>
        </GlassPanel>
      </Container>
    </PageWrapper>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms" element={withRouteSuspense(<RoomsPage />)} />
          <Route element={<BookingContextLayout />}>
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/booking/review" element={<BookingReviewPage />} />
            <Route path="/booking/confirmation" element={<BookingConfirmationPage />} />
          </Route>
          <Route path="/gallery" element={withRouteSuspense(<GalleryPage />)} />
          <Route path="/facilities" element={withRouteSuspense(<FacilitiesPage />)} />
          <Route path="/weddings-events" element={withRouteSuspense(<WeddingsEventsPage />)} />
          <Route path="/contact" element={withRouteSuspense(<ContactPage />)} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
