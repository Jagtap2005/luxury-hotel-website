import { useId, useState } from 'react'
import { ArrowLeft, BedDouble, ChevronDown, Compass, Maximize2, Sparkles, Users } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useBooking } from '@/context/BookingContext'
import { cn } from '@/lib/cn'

export interface RoomSelectorPanelProps {
  className?: string
}

/**
 * Accessible room and suite switcher for the demonstration booking flow,
 * displaying the active room's thumbnail, key specifications, and indicative demo rate.
 */
export function RoomSelectorPanel({ className }: RoomSelectorPanelProps) {
  const { allRooms, selectedRoom, setSelectedRoomSlug } = useBooking()
  const headingId = useId()
  const selectId = useId()
  const previewId = useId()
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null)

  const imageError = failedImageSrc === selectedRoom.image
  const isPortraitImage = selectedRoom.image.includes('intro-sanctuary')
  const isWideImage = selectedRoom.image.includes('hero-resort')
  const imageWidth = isPortraitImage ? 864 : isWideImage ? 1344 : 1152
  const imageHeight = isPortraitImage ? 1152 : isWideImage ? 756 : 864
  const formattedRate = `${selectedRoom.currencySymbol}${selectedRoom.pricePerNight.toLocaleString('en-US')}`
  const guestCapacityLabel = `Up to ${selectedRoom.maxGuests} ${
    selectedRoom.maxGuests === 1 ? 'Guest' : 'Guests'
  }`

  return (
    <GlassPanel
      as="section"
      intensity="medium"
      elevated
      padding="md"
      rounded="xl"
      aria-labelledby={headingId}
      className={cn(
        'border-[var(--glass-border-warm,rgba(191,146,112,0.28))]',
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-bronze,#BF9270)]/20 pb-4">
        <div className="min-w-0">
          <p className="m-0 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-bronze-deep,#8C6447)]">
            Suite Selection
          </p>
          <h2
            id={headingId}
            className="mt-1 font-display text-2xl font-medium leading-tight tracking-[-0.01em] text-[var(--color-brown,#352820)] sm:text-[1.75rem]"
          >
            Choose Your Suite
          </h2>
        </div>

        <Button
          to="/rooms"
          variant="outline"
          size="sm"
          leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
          className="shrink-0"
        >
          Browse All Suites
        </Button>
      </div>

      {/* Accessible Room Selector */}
      <div className="mt-5">
        <label
          htmlFor={selectId}
          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary,#6E5647)]"
        >
          <Sparkles
            className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze-deep,#8C6447)]"
            aria-hidden="true"
          />
          <span>Select Suite or Room</span>
        </label>

        <div className="relative">
          <select
            id={selectId}
            value={selectedRoom.slug}
            onChange={(event) => setSelectedRoomSlug(event.target.value)}
            aria-describedby={previewId}
            className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-[var(--color-bronze,#BF9270)]/40 bg-white/78 pl-3.5 pr-10 font-sans text-sm font-medium text-[var(--color-brown,#352820)] transition-colors duration-200 hover:border-[var(--color-bronze,#BF9270)]/70 focus:border-[var(--color-bronze-deep,#8C6447)] focus:outline-none focus:ring-2 focus:ring-[var(--color-bronze-deep,#8C6447)]/50"
          >
            {allRooms.map((room) => (
              <option key={room.id} value={room.slug}>
                {room.name} — {room.category} · Up to {room.maxGuests}{' '}
                {room.maxGuests === 1 ? 'Guest' : 'Guests'} · {room.currencySymbol}
                {room.pricePerNight.toLocaleString('en-US')}/night (Demo)
              </option>
            ))}
          </select>

          <ChevronDown
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-bronze-deep,#8C6447)]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Active Selection Compact Preview */}
      <div
        id={previewId}
        className="mt-4 rounded-2xl border border-[var(--color-bronze,#BF9270)]/25 bg-white/55 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] sm:p-4"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-[var(--color-beige,#EDCDBB)]/80 via-[var(--color-ivory,#FFEDDD)] to-[var(--color-peach,#E3B7A0)]/65 sm:w-44 md:w-48">
            {!imageError ? (
              <img
                src={selectedRoom.image}
                alt={selectedRoom.imageAlt}
                width={imageWidth}
                height={imageHeight}
                decoding="async"
                onError={() => setFailedImageSrc(selectedRoom.image)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-3 text-center"
              >
                <BedDouble className="h-6 w-6 text-[var(--color-bronze,#BF9270)]" />
                <span className="font-display text-base font-medium text-[var(--color-brown,#352820)]">
                  {selectedRoom.name}
                </span>
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-[var(--color-bronze,#BF9270)]/30 bg-[var(--color-ivory-soft,#FFF7F0)]/90 px-2.5 py-0.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[var(--color-bronze-deep,#8C6447)]">
                {selectedRoom.category}
              </span>

              <span
                title={selectedRoom.priceNote}
                className="inline-flex items-center gap-1 font-sans text-xs font-semibold tabular-nums text-[var(--color-brown,#352820)]"
              >
                <span>{formattedRate}</span>
                <span className="font-normal text-[var(--ink-secondary,#6E5647)]">
                  / night · Demo
                </span>
              </span>
            </div>

            <h3 className="font-display text-xl font-medium leading-snug text-[var(--color-brown,#352820)] sm:text-2xl">
              {selectedRoom.name}
            </h3>

            <p className="line-clamp-2 font-sans text-xs leading-relaxed text-[var(--ink-secondary,#6E5647)] sm:text-sm">
              {selectedRoom.shortDescription}
            </p>

            <dl className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 font-sans text-xs text-[var(--color-brown,#352820)]/85">
              <div className="inline-flex items-center gap-1.5">
                <dt className="sr-only">Guest capacity</dt>
                <Users
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <dd>{guestCapacityLabel}</dd>
              </div>

              <div className="inline-flex items-center gap-1.5">
                <dt className="sr-only">Room size</dt>
                <Maximize2
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <dd>{selectedRoom.sizeLabel}</dd>
              </div>

              <div className="inline-flex items-center gap-1.5">
                <dt className="sr-only">Bed configuration</dt>
                <BedDouble
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <dd>{selectedRoom.bedType}</dd>
              </div>

              <div className="inline-flex items-center gap-1.5">
                <dt className="sr-only">View</dt>
                <Compass
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-bronze,#BF9270)]"
                  aria-hidden="true"
                />
                <dd>{selectedRoom.viewLabel}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </GlassPanel>
  )
}
