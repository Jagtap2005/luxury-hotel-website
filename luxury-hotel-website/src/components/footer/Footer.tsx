import { Clock, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '@/components/common/BrandLogo'
import { Container } from '@/components/layout/Container'
import { NAV_LINKS, SITE_CONFIG, type SocialLinkItem } from '@/data/siteConfig'
import { cn } from '@/lib/cn'

const QUICK_NAV_PATHS = new Set(['/', '/gallery', '/contact'])
const EXPERIENCE_PATHS = new Set(['/rooms', '/facilities', '/weddings-events'])

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  switch (id) {
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      )
    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      )
    case 'journal':
      return <Globe className="h-4 w-4" aria-hidden="true" />
  }
}

export function Footer() {
  const currentYear = new Date().getFullYear()
  const quickLinks = NAV_LINKS.filter((item) => QUICK_NAV_PATHS.has(item.path))
  const experienceLinks = NAV_LINKS.filter((item) => EXPERIENCE_PATHS.has(item.path))
  const copyrightText = SITE_CONFIG.copyright.replace('{year}', String(currentYear))

  return (
    <footer
      aria-label="Site footer"
      className={cn(
        'relative border-t border-[var(--color-bronze,#BF9270)]/25',
        'bg-[linear-gradient(180deg,var(--color-ivory,#FFEDDD)_0%,var(--color-beige,#EDCDBB)_100%)]',
        'text-[var(--color-brown,#352820)]',
      )}
    >
      <Container size="default" className="py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Narrative Placeholder */}
          <div className="space-y-5 lg:col-span-4 lg:pr-6">
            <Link
              to="/"
              className="inline-block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-bronze-deep,#8C6447)]"
            >
              <BrandLogo
                brandName={SITE_CONFIG.brandName}
                tagline={SITE_CONFIG.tagline}
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--color-brown,#352820)]/80">
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <nav aria-label="Quick navigation" className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)] uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-0.5 text-sm lg:mt-5 lg:space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex min-h-11 items-center py-2 text-[var(--color-brown,#352820)]/85 transition-colors duration-200 hover:text-[var(--color-bronze-deep,#8C6447)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-deep,#8C6447)] motion-reduce:transition-none lg:min-h-0 lg:py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Resort Experiences */}
          <nav aria-label="Resort experiences" className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)] uppercase">
              Experiences
            </h2>
            <ul className="mt-4 space-y-0.5 text-sm lg:mt-5 lg:space-y-2.5">
              {experienceLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex min-h-11 items-center py-2 text-[var(--color-brown,#352820)]/85 transition-colors duration-200 hover:text-[var(--color-bronze-deep,#8C6447)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-deep,#8C6447)] motion-reduce:transition-none lg:min-h-0 lg:py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Contact Placeholders & Social Media */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-[var(--color-bronze-deep,#8C6447)] uppercase">
              Concierge
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[var(--color-brown,#352820)]/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <span className="break-all">{SITE_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock
                  className="h-4 w-4 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.contact.hours}</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {SITE_CONFIG.socials.map((social) => {
                const isPlaceholderHref = social.href.startsWith('#')

                return (
                  <a
                    key={social.id}
                    href={social.href}
                    aria-label={
                      isPlaceholderHref
                        ? `${social.ariaLabel} (placeholder link — not yet configured)`
                        : social.ariaLabel
                    }
                    aria-disabled={isPlaceholderHref || undefined}
                    title={
                      isPlaceholderHref
                        ? `${social.label} — Editable Placeholder (configure URL in siteConfig.ts)`
                        : social.label
                    }
                    onClick={isPlaceholderHref ? (event) => event.preventDefault() : undefined}
                    className={cn(
                      'inline-flex h-11 w-11 items-center justify-center rounded-full',
                      'border border-[var(--color-bronze,#BF9270)]/35 bg-white/45',
                      'text-[var(--color-brown,#352820)] backdrop-blur-sm',
                      'transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-deep,#8C6447)] motion-reduce:transition-none',
                      isPlaceholderHref
                        ? 'cursor-default opacity-80'
                        : 'hover:-translate-y-0.5 hover:border-[var(--color-bronze,#BF9270)] hover:bg-white/75 motion-reduce:hover:translate-y-0',
                    )}
                  >
                    <SocialIcon id={social.id} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Divider & Copyright Bar */}
        <div
          className={cn(
            'mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-bronze,#BF9270)]/25 pt-7',
            'text-xs text-[var(--color-brown,#352820)]/85 sm:flex-row sm:items-center',
          )}
        >
          <p>{copyrightText}</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <Link
              to="/rooms"
              className="inline-flex min-h-11 items-center py-2 transition-colors duration-200 hover:text-[var(--color-brown,#352820)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-deep,#8C6447)] motion-reduce:transition-none lg:min-h-0 lg:py-0.5"
            >
              Reservations
            </Link>
            <span aria-hidden="true" className="text-[var(--color-bronze-deep,#8C6447)]/70">
              ·
            </span>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center py-2 transition-colors duration-200 hover:text-[var(--color-brown,#352820)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-deep,#8C6447)] motion-reduce:transition-none lg:min-h-0 lg:py-0.5"
            >
              Concierge Enquiry
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
