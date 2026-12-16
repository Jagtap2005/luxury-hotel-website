# Luxury Hotel & Resort Website (Frontend)

A strictly frontend luxury hospitality web application built with React, TypeScript, Vite, and Tailwind CSS, featuring a warm glassmorphism design system, rich motion capabilities, and 3D visual foundations.

## Architecture Overview

- **Frontend-Only Architecture**: No backend servers, databases, or real payment gateways are used. All room availability, booking flows, and event enquiries operate using local JSON mock data, React state/Context, `localStorage`, and client-side Zod validation as interactive demonstrations.
- **Design Direction**: Soft dreamy luxury palette (`#FFEDDD` Soft Ivory, `#EDCDBB` Warm Beige, `#E3B7A0` Dusty Peach, `#BF9270` Muted Bronze) paired with frosted glass surfaces (`src/styles/tokens.css` and `src/styles/globals.css`).

## Installed Technologies

- **Core**: React 19, React DOM, TypeScript (strict mode), Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), custom CSS design tokens
- **Animation**: GSAP, `@gsap/react`, Framer Motion, Lenis
- **3D & WebGL**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Routing & Icons**: React Router DOM, Lucide React
- **Forms & Validation**: React Hook Form, Zod, `@hookform/resolvers`
- **Utilities**: `clsx`, `tailwind-merge`, `date-fns`
- **Linting**: ESLint with `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`

## Installation

```bash
cd luxury-hotel-website
npm install
```

## Available Scripts

- **Development server**:
  ```bash
  npm run dev
  ```
- **Production build**:
  ```bash
  npm run build
  ```
- **Preview production build**:
  ```bash
  npm run preview
  ```
- **Lint codebase**:
  ```bash
  npm run lint
  ```

## Project Folder Structure

```text
luxury-hotel-website/
├── public/
│   ├── images/
│   ├── videos/
│   ├── models/
│   └── fonts/
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── videos/
│   │   ├── icons/
│   │   └── models/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── footer/
│   │   ├── ui/
│   │   ├── cards/
│   │   ├── booking/
│   │   ├── animations/
│   │   └── 3d/
│   ├── pages/
│   │   ├── Home/
│   │   ├── Rooms/
│   │   ├── Gallery/
│   │   ├── Facilities/
│   │   ├── WeddingsEvents/
│   │   └── Contact/
│   ├── hooks/
│   ├── context/
│   ├── data/
│   ├── lib/
│   ├── styles/
│   │   ├── tokens.css
│   │   └── globals.css
│   ├── types/
│   │   └── routes.ts
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## Planned Pages (Next Phases)

- Home (`/`)
- Rooms (`/rooms`)
- Gallery (`/gallery`)
- Facilities (`/facilities`)
- Wedding & Events (`/weddings-events`)
- Contact Us (`/contact`)

## Phase 02 Homepage Assets & Mock Data

Replace the placeholder photography and demo copy in the locations below when customizing for a live property:

### Replaceable Images (`public/images/*.jpg`)

| File | Used In |
| --- | --- |
| `public/images/hero-resort.jpg` | `HeroSection`, `GalleryPreviewSection` |
| `public/images/intro-sanctuary.jpg` | `HotelIntroSection`, `GalleryPreviewSection` |
| `public/images/room-ivory-suite.jpg` | `FeaturedRoomsSection`, `GalleryPreviewSection` |
| `public/images/room-garden-villa.jpg` | `FeaturedRoomsSection` |
| `public/images/room-horizon-penthouse.jpg` | `FeaturedRoomsSection` |
| `public/images/facility-spa.jpg` | `FacilitiesPreviewSection`, `GalleryPreviewSection` |
| `public/images/facility-pool.jpg` | `FacilitiesPreviewSection` |
| `public/images/facility-dining.jpg` | `FacilitiesPreviewSection` |
| `public/images/events-pavilion.jpg` | `WeddingsEventsSection`, `GalleryPreviewSection` |
| `public/images/cta-twilight.jpg` | `FinalCtaSection` |

### Local Mock Data & Site Configuration (`src/data/`)

- `src/data/siteConfig.ts`: Central `SITE_CONFIG` (`brandName`, `tagline`, `description`, `contact`, `socials`, `copyright`) and `NAV_LINKS`.
- `src/data/roomsPreview.json`: 3 configurable signature suite/villa placeholders (`title`, `category`, `description`, `size`, `occupancy`, `placeholderRateLabel`, `image`, `imageAlt`).
- `src/data/facilitiesPreview.json`: 3 configurable amenity placeholders (`category`, `title`, `description`, `placeholderNote`, `image`, `imageAlt`).
- `src/data/galleryTestimonials.json`: 5 `gallery` preview entries (`title`, `category`, `image`, `imageAlt`, `aspect`) and 3 `testimonials` demo samples (`demoLabel`, `guestLabel`, `stayType`, `quote`, `rating`).
