import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import roomsData from '@/data/roomsData.json'
import type {
  BookingConfirmationRecord,
  BookingDraftState,
  BookingParty,
  BookingPricingBreakdown,
  BookingStayDates,
  GuestDetailsValues,
  StayDateValidationResult,
} from '@/types/booking'
import type { RoomItem } from '@/types/room'
import {
  BOOKING_PARTY_LIMITS,
  BOOKING_STORAGE_KEY,
  calculateBookingPricing,
  generateDemoBookingReference,
  getDefaultStayDates,
  isValidGuestDetails,
  validateStayDates,
} from '@/utils/bookingUtils'

const ALL_ROOMS = roomsData as readonly RoomItem[]

const EMPTY_GUEST: GuestDetailsValues = {
  fullName: '',
  email: '',
  phone: '',
  specialRequests: '',
}

interface PersistedBookingState {
  draft: BookingDraftState
  confirmation: BookingConfirmationRecord | null
  syncedQueryKey: string
  hasLocalEdits: boolean
}

export interface SyncSearchParamsOptions {
  isPopNavigation?: boolean
}

export interface BookingContextValue {
  draft: BookingDraftState
  selectedRoom: RoomItem
  allRooms: readonly RoomItem[]
  dateValidation: StayDateValidationResult
  pricing: BookingPricingBreakdown
  invalidRoomParam: string | null
  syncFromSearchParams: (params: URLSearchParams, options?: SyncSearchParamsOptions) => void
  setSelectedRoomSlug: (slug: string) => void
  updateDates: (dates: Partial<BookingStayDates>) => void
  updateParty: (party: Partial<BookingParty>) => void
  updateGuestDetails: (guest: GuestDetailsValues) => void
  hasValidGuestDetails: boolean
  confirmation: BookingConfirmationRecord | null
  confirmDemoBooking: () => BookingConfirmationRecord | null
  resetBookingFlow: () => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

function createDefaultDraft(): BookingDraftState {
  const defaultDates = getDefaultStayDates()
  return {
    roomSlug: ALL_ROOMS[0]?.slug ?? '',
    checkIn: defaultDates.checkIn,
    checkOut: defaultDates.checkOut,
    adults: 2,
    children: 0,
    rooms: 1,
    guest: { ...EMPTY_GUEST },
  }
}

function findRoomBySlugOrId(identifier: string | null | undefined): RoomItem | undefined {
  if (!identifier) return undefined
  const normalized = identifier.trim()
  if (!normalized) return undefined
  return ALL_ROOMS.find((room) => room.slug === normalized || room.id === normalized)
}

function clampPartyValue(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return fallback
  }
  const rounded = Math.round(value)
  return Math.min(max, Math.max(min, rounded))
}

function parseQueryInt(raw: string | null, min: number, max: number): number | null {
  if (!raw || !/^\d+$/.test(raw.trim())) {
    return null
  }
  const parsed = Number.parseInt(raw.trim(), 10)
  if (!Number.isInteger(parsed) || parsed < min || parsed > max) {
    return null
  }
  return parsed
}

function sanitizeGuest(raw: unknown): GuestDetailsValues {
  if (!raw || typeof raw !== 'object') {
    return { ...EMPTY_GUEST }
  }
  const record = raw as Record<string, unknown>
  return {
    fullName: typeof record.fullName === 'string' ? record.fullName.slice(0, 100) : '',
    email: typeof record.email === 'string' ? record.email.slice(0, 160) : '',
    phone: typeof record.phone === 'string' ? record.phone.slice(0, 30) : '',
    specialRequests:
      typeof record.specialRequests === 'string' ? record.specialRequests.slice(0, 500) : '',
  }
}

function sanitizeDraft(raw: unknown): BookingDraftState {
  const fallback = createDefaultDraft()
  if (!raw || typeof raw !== 'object') {
    return fallback
  }
  const record = raw as Record<string, unknown>
  const matchedRoom = findRoomBySlugOrId(
    typeof record.roomSlug === 'string' ? record.roomSlug : undefined,
  )

  const rawCheckIn = typeof record.checkIn === 'string' ? record.checkIn : ''
  const rawCheckOut = typeof record.checkOut === 'string' ? record.checkOut : ''
  const dateCheck = validateStayDates(rawCheckIn, rawCheckOut)
  const stayDates = dateCheck.isValid
    ? { checkIn: rawCheckIn, checkOut: rawCheckOut }
    : getDefaultStayDates()

  return {
    roomSlug: matchedRoom ? matchedRoom.slug : fallback.roomSlug,
    checkIn: stayDates.checkIn,
    checkOut: stayDates.checkOut,
    adults: clampPartyValue(
      record.adults,
      BOOKING_PARTY_LIMITS.adults.min,
      BOOKING_PARTY_LIMITS.adults.max,
      fallback.adults,
    ),
    children: clampPartyValue(
      record.children,
      BOOKING_PARTY_LIMITS.children.min,
      BOOKING_PARTY_LIMITS.children.max,
      fallback.children,
    ),
    rooms: clampPartyValue(
      record.rooms,
      BOOKING_PARTY_LIMITS.rooms.min,
      BOOKING_PARTY_LIMITS.rooms.max,
      fallback.rooms,
    ),
    guest: sanitizeGuest(record.guest),
  }
}

function sanitizeConfirmation(raw: unknown): BookingConfirmationRecord | null {
  if (!raw || typeof raw !== 'object') {
    return null
  }
  const record = raw as Record<string, unknown>
  if (
    typeof record.referenceCode !== 'string' ||
    !record.referenceCode ||
    typeof record.createdAtIso !== 'string' ||
    typeof record.roomSlug !== 'string' ||
    typeof record.roomName !== 'string' ||
    typeof record.roomCategory !== 'string' ||
    typeof record.roomImage !== 'string' ||
    typeof record.checkIn !== 'string' ||
    typeof record.checkOut !== 'string' ||
    !record.pricing ||
    typeof record.pricing !== 'object'
  ) {
    return null
  }

  const pricingRecord = record.pricing as Record<string, unknown>
  if (
    typeof pricingRecord.pricePerNight !== 'number' ||
    typeof pricingRecord.nights !== 'number' ||
    typeof pricingRecord.rooms !== 'number' ||
    typeof pricingRecord.estimatedSubtotal !== 'number' ||
    typeof pricingRecord.demoTaxRatePercent !== 'number' ||
    typeof pricingRecord.estimatedDemoTaxes !== 'number' ||
    typeof pricingRecord.estimatedDemoTotal !== 'number' ||
    typeof pricingRecord.currencySymbol !== 'string'
  ) {
    return null
  }

  return {
    referenceCode: record.referenceCode,
    createdAtIso: record.createdAtIso,
    roomSlug: record.roomSlug,
    roomName: record.roomName,
    roomCategory: record.roomCategory,
    roomImage: record.roomImage,
    checkIn: record.checkIn,
    checkOut: record.checkOut,
    adults: clampPartyValue(
      record.adults,
      BOOKING_PARTY_LIMITS.adults.min,
      BOOKING_PARTY_LIMITS.adults.max,
      2,
    ),
    children: clampPartyValue(
      record.children,
      BOOKING_PARTY_LIMITS.children.min,
      BOOKING_PARTY_LIMITS.children.max,
      0,
    ),
    rooms: clampPartyValue(
      record.rooms,
      BOOKING_PARTY_LIMITS.rooms.min,
      BOOKING_PARTY_LIMITS.rooms.max,
      1,
    ),
    guest: sanitizeGuest(record.guest),
    pricing: {
      pricePerNight: pricingRecord.pricePerNight,
      nights: pricingRecord.nights,
      rooms: pricingRecord.rooms,
      estimatedSubtotal: pricingRecord.estimatedSubtotal,
      demoTaxRatePercent: pricingRecord.demoTaxRatePercent,
      estimatedDemoTaxes: pricingRecord.estimatedDemoTaxes,
      estimatedDemoTotal: pricingRecord.estimatedDemoTotal,
      currencySymbol: pricingRecord.currencySymbol,
    },
  }
}

const BOOKING_QUERY_KEYS = ['room', 'checkIn', 'checkOut', 'adults', 'children', 'rooms'] as const

function buildBookingQueryKey(params: URLSearchParams): string {
  const normalized = new URLSearchParams()
  for (const key of BOOKING_QUERY_KEYS) {
    const val = params.get(key)
    if (val !== null && val !== '') {
      normalized.set(key, val)
    }
  }
  return normalized.toString()
}

function loadPersistedState(): PersistedBookingState {
  if (typeof window === 'undefined') {
    return {
      draft: createDefaultDraft(),
      confirmation: null,
      syncedQueryKey: '',
      hasLocalEdits: false,
    }
  }
  try {
    const raw = window.localStorage.getItem(BOOKING_STORAGE_KEY)
    if (!raw) {
      return {
        draft: createDefaultDraft(),
        confirmation: null,
        syncedQueryKey: '',
        hasLocalEdits: false,
      }
    }
    const parsed = JSON.parse(raw) as Record<string, unknown>
    return {
      draft: sanitizeDraft(parsed?.draft),
      confirmation: sanitizeConfirmation(parsed?.confirmation),
      syncedQueryKey: typeof parsed?.syncedQueryKey === 'string' ? parsed.syncedQueryKey : '',
      hasLocalEdits: Boolean(parsed?.hasLocalEdits),
    }
  } catch {
    return {
      draft: createDefaultDraft(),
      confirmation: null,
      syncedQueryKey: '',
      hasLocalEdits: false,
    }
  }
}

function persistState(state: PersistedBookingState): void {
  if (typeof window === 'undefined') {
    return
  }
  try {
    window.localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [initialState] = useState<PersistedBookingState>(() => loadPersistedState())
  const [draft, setDraft] = useState<BookingDraftState>(initialState.draft)
  const [confirmation, setConfirmation] = useState<BookingConfirmationRecord | null>(
    initialState.confirmation,
  )
  const [syncedQueryKey, setSyncedQueryKey] = useState<string>(initialState.syncedQueryKey)
  const [hasLocalEdits, setHasLocalEdits] = useState<boolean>(initialState.hasLocalEdits)
  const [invalidRoomParam, setInvalidRoomParam] = useState<string | null>(null)

  const hasMountedRef = useRef(false)
  const draftRef = useRef(draft)
  const syncedQueryKeyRef = useRef(syncedQueryKey)
  const hasLocalEditsRef = useRef(hasLocalEdits)

  useEffect(() => {
    draftRef.current = draft
    syncedQueryKeyRef.current = syncedQueryKey
    hasLocalEditsRef.current = hasLocalEdits

    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }
    persistState({ draft, confirmation, syncedQueryKey, hasLocalEdits })
  }, [draft, confirmation, syncedQueryKey, hasLocalEdits])

  const selectedRoom = useMemo(() => {
    return findRoomBySlugOrId(draft.roomSlug) ?? ALL_ROOMS[0]
  }, [draft.roomSlug])

  const dateValidation = useMemo(
    () => validateStayDates(draft.checkIn, draft.checkOut),
    [draft.checkIn, draft.checkOut],
  )

  const pricing = useMemo(
    () =>
      calculateBookingPricing(
        selectedRoom,
        dateValidation.isValid ? dateValidation.nights : 0,
        draft.rooms,
      ),
    [selectedRoom, dateValidation.isValid, dateValidation.nights, draft.rooms],
  )

  const hasValidGuestDetails = useMemo(() => isValidGuestDetails(draft.guest), [draft.guest])

  const syncFromSearchParams = useCallback(
    (params: URLSearchParams, options?: SyncSearchParamsOptions) => {
      const queryKey = buildBookingQueryKey(params)
      if (!queryKey) {
        setInvalidRoomParam(null)
        return
      }

      const isPopNavigation = options?.isPopNavigation ?? false
      if (
        isPopNavigation &&
        syncedQueryKeyRef.current === queryKey &&
        hasLocalEditsRef.current
      ) {
        setInvalidRoomParam(null)
        return
      }

      const roomParam = params.get('room')
      const checkInParam = params.get('checkIn')
      const checkOutParam = params.get('checkOut')
      const adultsParam = parseQueryInt(
        params.get('adults'),
        BOOKING_PARTY_LIMITS.adults.min,
        BOOKING_PARTY_LIMITS.adults.max,
      )
      const childrenParam = parseQueryInt(
        params.get('children'),
        BOOKING_PARTY_LIMITS.children.min,
        BOOKING_PARTY_LIMITS.children.max,
      )
      const roomsParam = parseQueryInt(
        params.get('rooms'),
        BOOKING_PARTY_LIMITS.rooms.min,
        BOOKING_PARTY_LIMITS.rooms.max,
      )

      let resolvedRoomSlug: string | undefined
      if (roomParam !== null && roomParam.trim() !== '') {
        const matched = findRoomBySlugOrId(roomParam)
        if (matched) {
          resolvedRoomSlug = matched.slug
          setInvalidRoomParam(null)
        } else {
          setInvalidRoomParam(roomParam.trim())
        }
      } else {
        setInvalidRoomParam(null)
      }

      syncedQueryKeyRef.current = queryKey
      hasLocalEditsRef.current = false
      setSyncedQueryKey(queryKey)
      setHasLocalEdits(false)

      const prev = draftRef.current
      let nextCheckIn = prev.checkIn
      let nextCheckOut = prev.checkOut

      if (checkInParam !== null || checkOutParam !== null) {
        const candidateCheckIn = checkInParam ?? prev.checkIn
        const candidateCheckOut = checkOutParam ?? prev.checkOut
        if (validateStayDates(candidateCheckIn, candidateCheckOut).isValid) {
          nextCheckIn = candidateCheckIn
          nextCheckOut = candidateCheckOut
        }
      }

      const nextRoomSlug = resolvedRoomSlug ?? prev.roomSlug
      const nextAdults = adultsParam ?? prev.adults
      const nextChildren = childrenParam ?? prev.children
      const nextRooms = roomsParam ?? prev.rooms

      if (
        nextRoomSlug === prev.roomSlug &&
        nextCheckIn === prev.checkIn &&
        nextCheckOut === prev.checkOut &&
        nextAdults === prev.adults &&
        nextChildren === prev.children &&
        nextRooms === prev.rooms
      ) {
        return
      }

      const nextDraft: BookingDraftState = {
        ...prev,
        roomSlug: nextRoomSlug,
        checkIn: nextCheckIn,
        checkOut: nextCheckOut,
        adults: nextAdults,
        children: nextChildren,
        rooms: nextRooms,
      }
      draftRef.current = nextDraft
      setConfirmation(null)
      setDraft(nextDraft)
    },
    [],
  )

  const setSelectedRoomSlug = useCallback((slug: string) => {
    const matched = findRoomBySlugOrId(slug)
    if (!matched) return
    setInvalidRoomParam(null)
    const prev = draftRef.current
    if (prev.roomSlug === matched.slug) return

    const nextDraft: BookingDraftState = { ...prev, roomSlug: matched.slug }
    draftRef.current = nextDraft
    hasLocalEditsRef.current = true
    setHasLocalEdits(true)
    setConfirmation(null)
    setDraft(nextDraft)
  }, [])

  const updateDates = useCallback((dates: Partial<BookingStayDates>) => {
    const prev = draftRef.current
    const nextCheckIn = dates.checkIn !== undefined ? dates.checkIn : prev.checkIn
    const nextCheckOut = dates.checkOut !== undefined ? dates.checkOut : prev.checkOut
    if (nextCheckIn === prev.checkIn && nextCheckOut === prev.checkOut) {
      return
    }

    const nextDraft: BookingDraftState = {
      ...prev,
      checkIn: nextCheckIn,
      checkOut: nextCheckOut,
    }
    draftRef.current = nextDraft
    hasLocalEditsRef.current = true
    setHasLocalEdits(true)
    setConfirmation(null)
    setDraft(nextDraft)
  }, [])

  const updateParty = useCallback((party: Partial<BookingParty>) => {
    const prev = draftRef.current
    const nextAdults =
      party.adults !== undefined
        ? clampPartyValue(
            party.adults,
            BOOKING_PARTY_LIMITS.adults.min,
            BOOKING_PARTY_LIMITS.adults.max,
            prev.adults,
          )
        : prev.adults
    const nextChildren =
      party.children !== undefined
        ? clampPartyValue(
            party.children,
            BOOKING_PARTY_LIMITS.children.min,
            BOOKING_PARTY_LIMITS.children.max,
            prev.children,
          )
        : prev.children
    const nextRooms =
      party.rooms !== undefined
        ? clampPartyValue(
            party.rooms,
            BOOKING_PARTY_LIMITS.rooms.min,
            BOOKING_PARTY_LIMITS.rooms.max,
            prev.rooms,
          )
        : prev.rooms

    if (
      nextAdults === prev.adults &&
      nextChildren === prev.children &&
      nextRooms === prev.rooms
    ) {
      return
    }

    const nextDraft: BookingDraftState = {
      ...prev,
      adults: nextAdults,
      children: nextChildren,
      rooms: nextRooms,
    }
    draftRef.current = nextDraft
    hasLocalEditsRef.current = true
    setHasLocalEdits(true)
    setConfirmation(null)
    setDraft(nextDraft)
  }, [])

  const updateGuestDetails = useCallback((guest: GuestDetailsValues) => {
    const prev = draftRef.current
    if (
      prev.guest.fullName === guest.fullName &&
      prev.guest.email === guest.email &&
      prev.guest.phone === guest.phone &&
      prev.guest.specialRequests === guest.specialRequests
    ) {
      return
    }

    const nextDraft: BookingDraftState = {
      ...prev,
      guest: {
        fullName: guest.fullName,
        email: guest.email,
        phone: guest.phone,
        specialRequests: guest.specialRequests,
      },
    }
    draftRef.current = nextDraft
    hasLocalEditsRef.current = true
    setHasLocalEdits(true)
    setConfirmation(null)
    setDraft(nextDraft)
  }, [])

  const confirmDemoBooking = useCallback((): BookingConfirmationRecord | null => {
    const currentDates = validateStayDates(draft.checkIn, draft.checkOut)
    if (!currentDates.isValid || !isValidGuestDetails(draft.guest)) {
      return null
    }
    if (
      draft.adults < BOOKING_PARTY_LIMITS.adults.min ||
      draft.adults > BOOKING_PARTY_LIMITS.adults.max ||
      draft.children < BOOKING_PARTY_LIMITS.children.min ||
      draft.children > BOOKING_PARTY_LIMITS.children.max ||
      draft.rooms < BOOKING_PARTY_LIMITS.rooms.min ||
      draft.rooms > BOOKING_PARTY_LIMITS.rooms.max
    ) {
      return null
    }

    const currentPricing = calculateBookingPricing(selectedRoom, currentDates.nights, draft.rooms)
    const record: BookingConfirmationRecord = {
      referenceCode: generateDemoBookingReference(),
      createdAtIso: new Date().toISOString(),
      roomSlug: selectedRoom.slug,
      roomName: selectedRoom.name,
      roomCategory: selectedRoom.category,
      roomImage: selectedRoom.image,
      checkIn: draft.checkIn,
      checkOut: draft.checkOut,
      adults: draft.adults,
      children: draft.children,
      rooms: draft.rooms,
      guest: {
        fullName: draft.guest.fullName.trim(),
        email: draft.guest.email.trim(),
        phone: draft.guest.phone.trim(),
        specialRequests: draft.guest.specialRequests.trim(),
      },
      pricing: currentPricing,
    }

    setConfirmation(record)
    persistState({
      draft,
      confirmation: record,
      syncedQueryKey: syncedQueryKeyRef.current,
      hasLocalEdits: hasLocalEditsRef.current,
    })
    return record
  }, [draft, selectedRoom])

  const resetBookingFlow = useCallback(() => {
    const freshDraft = createDefaultDraft()
    draftRef.current = freshDraft
    syncedQueryKeyRef.current = ''
    hasLocalEditsRef.current = false
    setDraft(freshDraft)
    setConfirmation(null)
    setSyncedQueryKey('')
    setHasLocalEdits(false)
    setInvalidRoomParam(null)
    persistState({
      draft: freshDraft,
      confirmation: null,
      syncedQueryKey: '',
      hasLocalEdits: false,
    })
  }, [])

  const value = useMemo<BookingContextValue>(
    () => ({
      draft,
      selectedRoom,
      allRooms: ALL_ROOMS,
      dateValidation,
      pricing,
      invalidRoomParam,
      syncFromSearchParams,
      setSelectedRoomSlug,
      updateDates,
      updateParty,
      updateGuestDetails,
      hasValidGuestDetails,
      confirmation,
      confirmDemoBooking,
      resetBookingFlow,
    }),
    [
      draft,
      selectedRoom,
      dateValidation,
      pricing,
      invalidRoomParam,
      syncFromSearchParams,
      setSelectedRoomSlug,
      updateDates,
      updateParty,
      updateGuestDetails,
      hasValidGuestDetails,
      confirmation,
      confirmDemoBooking,
      resetBookingFlow,
    ],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider.')
  }
  return context
}
