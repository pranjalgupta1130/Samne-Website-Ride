# Samne Ride (`/ride`)

Interactive mobile-first QR landing experience for passengers inside [Samne](https://samne.in) auto-rickshaw displays across Mumbai.

---

## Overview & Positioning

**Samne Ride** powers the `/ride` QR scan experience for [Samne](https://samne.in), which places eye-level, inside-cabin illuminated displays inside auto-rickshaws across Mumbai's Western Suburbs (Bandra, Khar, Santacruz, Andheri) with live tracking, geotagged proof, and QR scan engagement. Samne does **not** offer exterior transit wraps.

- Visiting `/` (`src/app/page.tsx`) automatically redirects to `/ride` (preserving `?auto=` and `?zone=` query parameters when provided).
- Designed for `375px–430px` mobile viewports with `44px+` minimum touch targets and `prefers-reduced-motion` support.

---

## Key Passenger & Brand Features

1. **Scratch-to-Reveal Ride Message (`src/components/ScratchRevealCard.tsx`, `src/lib/messages.ts`)**
   - HTML5 Canvas yellow foil (`#FCD144`) with non-passive touch listeners (`touch-action: none`), a real-time `scaleX` scratch progress bar, `canvas-confetti` celebration at 50%+ clear, and a `"Bumpy road? Tap to reveal instantly →"` fallback button.
   - Displays one of 5 road-agnostic Mumbai auto messages selected deterministically by IST hour in `getInitialMessageIndex`.
2. **Previous Rider's Message (`src/components/RideExperience.tsx`, `src/app/api/note/route.ts`)**
   - `"Read the previous rider's message"` button fetches `GET /api/note` (`cache: "no-store"`, `4s` timeout), distinguishing live stored notes (`source: "live"`) from curated Mumbai fallback notes (`source: "fallback"`).
3. **2-Question Mumbai Commute Poll (`src/components/CommuteMiniGame.tsx`)**
   - Two 1-tap polls (*"Which stretch tests your patience most today?"* and *"Current backseat energy?"*) with GPU-composited `scaleX` result bars.
   - `computePollPercentages` guarantees deterministic integer percentages summing to `100%` across all options; each question locks immediately after a choice is made.
4. **Rider Note Relay (`src/components/RideExperience.tsx`, `src/app/api/note/route.ts`)**
   - Optional `"Leave a message for the next rider"` input (`maxLength={90}`) plus 3 quick-tap chips (`"Have a smooth ride!"`, `"Grab a cutting chai after"`, `"You're right on time"`).
   - `POST /api/note` strips URLs/HTML angle brackets, filters profanity, records a server `recorded_at` timestamp, and updates the in-memory queue.
5. **Shareable Transit Receipt (`src/components/RideReceiptCard.tsx`)**
   - Cream thermal paper ticket (`#FBF8F1`) stamped with `IST TIME`, `AREA: Western Suburbs`, `COMMUTE POLL PICK`, `BACKSEAT ENERGY`, `REVEALED MESSAGE`, `NOTE FOR NEXT RIDER` (or `PASSED ON GOOD VIBES` when skipped), and `METER ACTIVE • ZERO SURGE`.
   - Exports `samne-ride-receipt.png` via `html-to-image` (`toPng` with `pixelRatio: 2`, `backgroundColor: "#000000"`, `cacheBust: true`) using Web Share API or direct PNG download fallback.
6. **Brand Pilot & Contact Links (`src/components/BrandPitchSection.tsx`, `src/components/TrustAndProof.tsx`, `src/components/HeaderBar.tsx`)**
   - Interactive `20 / 50 / 100 Autos` fleet tier switcher with a pre-filled WhatsApp pilot CTA (`917506698348`) and an expandable Media Kit & Pricing form (`Brand Name`, `Person Name`, `Phone / Email` → `POST /api/lead`).
   - Direct brand & contact links: [samne.in](https://samne.in), WhatsApp (`917506698348` in header `Contact Us` and floating `#25D366` button), LinkedIn ([linkedin.com/company/samne](https://www.linkedin.com/company/samne) `#0A66C2` button), `mailto:dillan@samne.in`, and `mailto:pranjal@samne.in`.

---

## Tech Stack & Architecture

- **Framework**: Next.js 16 (App Router) & React 19
- **Language**: TypeScript (`strict: true`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animations**: Framer Motion (`motion/react` with `MotionConfig reducedMotion="user"`)
- **Icons & Utilities**: `lucide-react`, `html-to-image`, `canvas-confetti`
- **API Routes**:
  - `POST /api/scan` (`src/app/api/scan/route.ts`) — Records optional `auto_id`/`zone` and server `recorded_at` timestamp.
  - `POST /api/lead` (`src/app/api/lead/route.ts`) — Validates `brandName`, `name`, and `contact`, and records `recorded_at`.
  - `GET / POST /api/note` (`src/app/api/note/route.ts`) — Serves and stores sanitized rider relay notes with `recorded_at` and `source`.
  - Persistence helper (`src/lib/persistence.ts`) — `forwardWebhookEvent` and `fetchLatestPersistedNote` forward/read events when webhook env vars are configured.

### Folder Overview

```text
Samne_Ride/
├── public/
│   └── images/
│       ├── samne-logo.png          # Official Samne logo
│       └── samne-auto-driver.jpg   # In-auto backlit display photo
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── lead/route.ts       # B2B media kit inquiry endpoint
│   │   │   ├── note/route.ts       # Rider relay GET/POST endpoint
│   │   │   └── scan/route.ts       # QR scan telemetry endpoint
│   │   ├── ride/page.tsx           # Server Component parsing ?auto= & ?zone=
│   │   ├── globals.css             # Theme tokens, reduced-motion, ticket edges
│   │   ├── icon.png                # Favicon
│   │   ├── layout.tsx              # Google Fonts & mobile viewport metadata
│   │   └── page.tsx                # Redirects / -> /ride
│   ├── components/
│   │   ├── BrandPitchSection.tsx   # Fleet tier switcher & Media Kit form
│   │   ├── CommuteMiniGame.tsx     # Locked 2-question poll with 100% math
│   │   ├── HeaderBar.tsx           # Sticky header (logo + Contact Us)
│   │   ├── RideExperience.tsx      # Client orchestrator, relay & About Samne
│   │   ├── RideReceiptCard.tsx     # Thermal transit receipt & PNG export
│   │   ├── ScratchRevealCard.tsx   # Touch-safe HTML5 Canvas scratch foil
│   │   └── TrustAndProof.tsx       # Pilot stats, How it works & footer
│   └── lib/
│       ├── messages.ts             # 5 road-agnostic messages & IST selector
│       ├── persistence.ts          # Webhook forwarder & note read helper
│       └── telemetry.ts            # URL param parser & scan logger
└── package.json
```

---

## Local Setup & Verification

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Type-check
npx tsc --noEmit

# 4. Build for production and start server
npm run build
npm start
```

Open `http://localhost:3000/ride` (or `http://localhost:3000/ride?auto=014&zone=bandra`).

---

## Environment Variables & Deployment

All environment variables are optional. When unset, `/api/scan`, `/api/lead`, and `/api/note` log to `console.info` and use in-memory/fallback state so the app never fails in local or preview environments.

| Variable | Purpose |
| --- | --- |
| `SAMNE_WEBHOOK_URL` | Shared webhook endpoint receiving `scan`, `lead`, and `note` events. |
| `SAMNE_SCAN_WEBHOOK_URL` | Optional per-route webhook override for `POST /api/scan`. |
| `SAMNE_LEAD_WEBHOOK_URL` | Optional per-route webhook override for `POST /api/lead`. |
| `SAMNE_NOTE_WEBHOOK_URL` | Optional per-route webhook override for `POST /api/note`. |
| `SAMNE_NOTE_READ_URL` | Optional `GET` endpoint returning `{ note, recorded_at }` across cold starts. |
| `SAMNE_WEBHOOK_SECRET` | Optional Bearer token sent as `Authorization: Bearer <secret>`. |

### Pre-Rollout Checklist
- Spot-check touch scratching, poll locking, and `samne-ride-receipt.png` export/Web Share on a physical mobile device (`375px–430px` viewport) before printing and deploying QR stickers.
