import { SectionHeading } from '@/components/common/SectionHeading'
import { Container } from '@/components/layout/Container'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { GlassPanel } from '@/components/ui/GlassPanel'

export function ContactPage() {
  return (
    <PageWrapper>
      <Container className="py-12 sm:py-16">
        <GlassPanel padding="lg" rounded="xl" elevated>
          <SectionHeading
            as="h1"
            eyebrow="Concierge"
            title="Contact Us"
            subtitle="Minimal route placeholder for location guidance and concierge enquiries."
          />
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            This page shell is prepared for upcoming concierge contact channels and guest enquiry
            forms.
          </p>
        </GlassPanel>
      </Container>
    </PageWrapper>
  )
}

export default ContactPage
