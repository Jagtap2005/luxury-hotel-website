import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { MainLayout } from '@/components/layout/MainLayout'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { BookingProvider } from '@/context/BookingContext'
import { BookingConfirmationPage } from '@/pages/Booking/BookingConfirmationPage'
import { BookingPage } from '@/pages/Booking/BookingPage'
import { BookingReviewPage } from '@/pages/Booking/BookingReviewPage'
import { ContactPage } from '@/pages/Contact/ContactPage'
import { FacilitiesPage } from '@/pages/Facilities/FacilitiesPage'
import { GalleryPage } from '@/pages/Gallery/GalleryPage'
import { HomePage } from '@/pages/Home/HomePage'
import { RoomsPage } from '@/pages/Rooms/RoomsPage'
import { WeddingsEventsPage } from '@/pages/WeddingsEvents/WeddingsEventsPage'

function NotFoundPage() {
  return (
    <PageWrapper>
      <Container size="narrow" className="py-16 sm:py-24">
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
      <BookingProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/booking/review" element={<BookingReviewPage />} />
            <Route path="/booking/confirmation" element={<BookingConfirmationPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/weddings-events" element={<WeddingsEventsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BookingProvider>
    </BrowserRouter>
  )
}

export default App
