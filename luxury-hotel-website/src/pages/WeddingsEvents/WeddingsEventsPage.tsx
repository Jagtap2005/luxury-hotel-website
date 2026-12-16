import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { GlassPanel } from '@/components/ui/GlassPanel'

export function WeddingsEventsPage() {
  return (
    <PageWrapper>
      <Container className="py-12 sm:py-16">
        <GlassPanel padding="lg" rounded="xl" elevated>
          <SectionHeading
            as="h1"
            eyebrow="Celebrations"
            title="Weddings & Events"
            subtitle="Minimal route placeholder for private celebrations, gatherings, and event spaces."
          />
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            This page shell is prepared for upcoming venue showcases and bespoke celebration
            planning details.
          </p>
        </GlassPanel>
      </Container>
    </PageWrapper>
  )
}

export default WeddingsEventsPage
