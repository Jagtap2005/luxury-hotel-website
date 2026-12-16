import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { GlassPanel } from '@/components/ui/GlassPanel'

export function FacilitiesPage() {
  return (
    <PageWrapper>
      <Container className="py-12 sm:py-16">
        <GlassPanel padding="lg" rounded="xl" elevated>
          <SectionHeading
            as="h1"
            eyebrow="Wellness & Dining"
            title="Facilities"
            subtitle="Minimal route placeholder for spa rituals, dining spaces, and leisure amenities."
          />
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            This page shell is prepared for upcoming wellness, culinary, and resort facility
            highlights.
          </p>
        </GlassPanel>
      </Container>
    </PageWrapper>
  )
}

export default FacilitiesPage
