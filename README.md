# Skybook Frontend — Beyond the Destination

<div align="center">

[![React 19](https://img.shields.io/badge/React-19.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8%20Strict%20(0%20any)-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 6](https://img.shields.io/badge/Vite-6.2-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Three.js](https://img.shields.io/badge/Three.js%20%26%20R3F-Procedural%203D-000000?logo=threedotjs&logoColor=white)](#11-procedural-3d-aviation-engine-a380-800--b777-300er)
[![Styled Components](https://img.shields.io/badge/Styled_Components-6.1-DB7093?logo=styledcomponents&logoColor=white)](https://styled-components.com/)
[![TanStack Query](https://img.shields.io/badge/TanStack%20Query-5.71-FF4154?logo=reactquery&logoColor=white)](https://tanstack.com/query)
[![Zustand](https://img.shields.io/badge/Zustand-5.0-443E38)](https://zustand-demo.pmnd.rs/)
[![Vitest](https://img.shields.io/badge/Vitest-33%20Suites%20%7C%2074%20Passing-6E9F18?logo=vitest&logoColor=white)](#21-automated-testing-strategy-vitest--playwright)
[![Playwright](https://img.shields.io/badge/Playwright-5%20Viewports%20(0px%20Overflow)-2EAD33?logo=playwright&logoColor=white)](#13-design-system-wcag-21-aa--2026-foldable-responsiveness)
[![Bundle Budget](https://img.shields.io/badge/Main%20Chunk-98.67%20KB%20Gzip-brightgreen)](#22-architectural-budget-gate-check-budgetsmjs)
[![WebP Budget](https://img.shields.io/badge/WebP%20Media-5.31%20MB%20Optimized-0EA5E9)](#18-core-web-vitals-telemetry--performance-engineering)
[![WCAG 2.1 AA](https://img.shields.io/badge/WCAG-2.1%20AA%20Keyboard%20%26%202D%20Deck-005A9C)](#12-webgl-resilience--accessible-2d-cabin-deck-map)
[![Nginx Edge](https://img.shields.io/badge/Nginx-1.27%20Hardened%20Edge-009639?logo=nginx&logoColor=white)](#23-edge-containerization--nginx-hardening)

**Editorial Global Destination Discovery, Interactive 3D Widebody Cabin Explorer & End-to-End Flight Companion**  
*A strict TypeScript React 19 SPA engineered with procedural Three.js aircraft cutaways (Airbus A380-800 Prestige & Boeing 777-300ER Sovereign), interactive 3-bay 3D Window View (Daylight / Golden Hour / Starlit Night), WCAG 2.1 AA keyboard-accessible 2D fallback, bilingual EN/PT-BR editorial catalog across 20 global hubs, complete offline interactive demo funnel, real-time SSE seat synchronization, and automated architectural budgets.*

[🇺🇸 English](#-english) &nbsp;•&nbsp; [🇧🇷 Português](#-português)

</div>

---

## Visual Preview

<p align="center">
  <img src="docs/screenshots/desktop-home.png" alt="Skybook Editorial Home (Desktop)" width="49%" />
  <img src="docs/screenshots/desktop-cabin.png" alt="Skybook Interactive 3D A380-800 Cabin Explorer" width="49%" />
</p>
<p align="center">
  <img src="docs/screenshots/mobile-home.png" alt="Skybook Responsive Mobile Home" width="260" />
</p>

---

<a name="-english"></a>
# 🇺🇸 English

## Executive Engineering Summary

| Area | Skybook Frontend Implementation |
|---|---|
| **Frontend Architecture** | Feature-driven **React 19.1** SPA (`app`, `core`, `features`, `shared`) with route-level lazy code-splitting (`React.lazy` + `Suspense`) and **TypeScript 5.8 Strict (`0` explicit `any` escapes)** |
| **3D Aviation Engine** | 100% procedural **Three.js 0.175 + React Three Fiber 9 + Drei 10** aircraft geometry for **Airbus A380-800 Prestige** (`66` seats) and **Boeing 777-300ER Sovereign** (`76` seats), including triple-bay Window View (`Forward / Over Wing / Aft`), motorized shade & smart tint, and **Daylight / Golden Hour / Starlit Night** skies |
| **Accessibility (WCAG 2.1 AA)** | Keyboard-operable 2D cabin deck map (`SeatDeckMap2D`), `useRovingTabIndex`, `useFocusTrap`, skip link, semantic landmarks (`main`/`footer`/`nav`), live regions, `prefers-reduced-motion`, and automatic `WebGLErrorBoundary` fallback |
| **Global Editorial Catalog** | **20 international hubs** (`HND`, `CDG`, `DXB`, `LHR`, `JFK`, `LAX`, `GRU`, `SIN`, `FCO`, `ZRH`, `SYD`, `LIS`, `DOH`, `RUH`, `AKL`, `OOL`, `PVG`, `ICN`, `KRK`, `SVO`), zero repeated guide imagery, and responsive optimized WebP photography |
| **Internationalization (i18n)** | **100% recursive EN / PT-BR parity** (all nested keys, `{city}`/`{count}`/`{max}` placeholders, Hero slides, and catalog overlays in `useLocalizedCatalog.ts`) continuously verified in CI |
| **Server & Client State** | **TanStack Query 5.71** for remote cache + lean **Zustand 5.0** stores (`auth`, `booking`, `currency`, `theme`, `toast`, `locale`) + **React Hook Form 7.55 & Zod 3.24** |
| **Real-Time & Demo Funnel** | Live **SSE** seat stream (`useSeatStream`) + complete end-to-end **offline interactive demo funnel** (`demoBookingService`: seats -> passenger manifest -> sandbox checkout -> `SKYBOOK-V2` pass) when backend `:8080` is unreachable |
| **HTTP Client & Tracing** | [`httpClient.ts`](src/core/api/httpClient.ts) with **W3C `traceparent`** injection, `AbortSignal` + strict **15s** timeout composition, automatic `401` session clearing, and typed `ApiClientError` |
| **Multi-Currency & Travel Utility** | Live/fallback `USD`, `BRL`, `EUR` switching, cryptographic **`SKYBOOK-V2` HMAC-SHA256** verifier (`BoardingPassVerifier`), `.ics` calendar export, and **on-demand lazy-loaded `jsPDF` boarding pass export** |
| **Design System & Anti-Flash** | `styled-components 6.1` with `Fraunces` / `Plus Jakarta Sans` / `JetBrains Mono` tokens, custom vector `SkybookLogo`, Light / Dark / System modes, and pre-hydration theme script in [`index.html`](index.html) eliminating theme flash |
| **Web Vitals Telemetry** | Native **LCP, CLS, and INP** collection via [`webVitals.ts`](src/core/telemetry/webVitals.ts) and responsive WebP optimization pipeline (`scripts/optimize-images.mjs`) |
| **Responsive & 2026 Foldables** | Verified via Playwright across **5 viewports** — Desktop (`1440×900`), Ultrawide (`2560×1080`), Mobile (`390×844`), Foldable Cover (`344×882`), and Foldable Inner (`717×512`) — with **0px horizontal overflow** and **CLS 0** |
| **Architecture Gate (`check:arch`)** | [`scripts/check-budgets.mjs`](scripts/check-budgets.mjs): **`154` source files · `0` files &ge; 500 lines · `0` explicit `any` · `98.67 KB` main gzip chunk (limit `120 KB`) · `5.31 MB` optimized WebP (limit `5.5 MB`)** |
| **Automated Testing** | **33 / 33 Vitest suites passing (`74 / 74` tests, `0` failures)** · `tsc --noEmit` (`0` errors) · `vite build` (`2,604` modules) · deterministic **Playwright E2E** (`webServer`) across 5 viewports (`0` runtime errors) |
| **Edge Container & Security** | Multi-stage `node:22-alpine` &rarr; non-root `nginxinc/nginx-unprivileged:1.27-alpine` (`:8080`) with immutable `/assets/` caching, SSE-ready `/api/` reverse proxy, `server_tokens off`, and **4 edge security headers** (`nosniff`, `DENY`, `Referrer-Policy`, `Permissions-Policy`) |

---

## Table of Contents

<details open>
<summary><b>Click to expand / collapse full table of contents (37 sections)</b></summary>

### Part I: Vision, Catalog, Architecture & Client Domain
- [1. Overview](#1-overview)
- [2. Core Capabilities & 20 Global Hubs Matrix](#2-core-capabilities--20-global-hubs-matrix)
- [3. System, State & Real-Time Architecture](#3-system-state--real-time-architecture)
- [4. Feature-Driven Modular Architecture & Style Isolation](#4-feature-driven-modular-architecture--style-isolation)
- [5. Domain & Client State Model](#5-domain--client-state-model)
- [6. Client Business Invariants, Zod Schemas & Fare Formula](#6-client-business-invariants-zod-schemas--fare-formula)
- [7. Bilingual i18n Engine (100% Recursive EN / PT-BR Parity)](#7-bilingual-i18n-engine-100-recursive-en--pt-br-parity)

### Part II: Persistence, Networking, Real-Time, 3D Engine & Accessibility
- [8. Local Storage & Pre-Hydration Anti-Flash Architecture](#8-local-storage--pre-hydration-anti-flash-architecture)
- [9. HTTP Client, W3C traceparent Propagation & Composable Timeout](#9-http-client-w3c-traceparent-propagation--composable-timeout)
- [10. Real-Time SSE Synchronization & Offline Preview Mode](#10-real-time-sse-synchronization--offline-preview-mode)
- [11. Procedural 3D Aviation Engine (A380-800 & B777-300ER)](#11-procedural-3d-aviation-engine-a380-800--b777-300er)
- [12. WebGL Resilience & Accessible 2D Cabin Deck Map](#12-webgl-resilience--accessible-2d-cabin-deck-map)
- [13. Design System, WCAG 2.1 AA & 2026 Foldable Responsiveness](#13-design-system-wcag-21-aa--2026-foldable-responsiveness)
- [14. Digital Wallet, SKYBOOK-V2 HMAC Verifier, .ics Calendar & Lazy PDF](#14-digital-wallet-skybook-v2-hmac-verifier-ics-calendar--lazy-pdf)

### Part III: Resilience, Routes, Performance & Structure
- [15. Client Failure Scenarios & Resilience Matrix](#15-client-failure-scenarios--resilience-matrix)
- [16. End-to-End Traveler Journey (Frontend <-> Backend)](#16-end-to-end-traveler-journey-frontend---backend)
- [17. Complete Route & Screen Inventory (Code-Splitting)](#17-complete-route--screen-inventory-code-splitting)
- [18. Core Web Vitals Telemetry & Performance Engineering](#18-core-web-vitals-telemetry--performance-engineering)
- [19. Repository Structure](#19-repository-structure)
- [20. Complete Technology Stack](#20-complete-technology-stack)

### Part IV: Testing, Budgets, Edge Nginx, Execution & Technical Appendices
- [21. Automated Testing Strategy (Vitest & Playwright)](#21-automated-testing-strategy-vitest--playwright)
- [22. Architectural Budget Gate (check-budgets.mjs)](#22-architectural-budget-gate-check-budgetsmjs)
- [23. Edge Containerization & Nginx Hardening](#23-edge-containerization--nginx-hardening)
- [24. CI/CD Pipeline & Deterministic Playwright webServer](#24-cicd-pipeline--deterministic-playwright-webserver)
- [25. Getting Started, Scripts & Environment Variables](#25-getting-started-scripts--environment-variables)
- [26. Architectural Decisions & Deliberate Scope (Anti-Overengineering)](#26-architectural-decisions--deliberate-scope-anti-overengineering)
- [27. Technical Review & Quality Gate (Distinguished Audit v5)](#27-technical-review--quality-gate-distinguished-audit-v5)
- [28. Roadmap & Author](#28-roadmap--author)
- [29. Technical Appendix A — Procedural 3D Spec, Theme Tokens & WCAG Keyboard Matrix](#29-technical-appendix-a--procedural-3d-spec-theme-tokens--wcag-keyboard-matrix)
- [30. Technical Appendix B — API Client Surface, Vite Config & Budget Enforcement](#30-technical-appendix-b--api-client-surface-vite-config--budget-enforcement)
- [31. Technical Appendix C — Complete 33-Suite Vitest Catalog & 3 Playwright Specs](#31-technical-appendix-c--complete-33-suite-vitest-catalog--3-playwright-specs)
- [32. Technical Appendix D — Edge Blueprint (Dockerfile, Full Nginx, WebP & Anti-Flash Flow)](#32-technical-appendix-d--edge-blueprint-dockerfile-full-nginx-webp--anti-flash-flow)
- [33. Technical Appendix E — HTTP Client Tracing, Composable Timeout & Anti-Flash Boot](#33-technical-appendix-e--http-client-tracing-composable-timeout--anti-flash-boot)
- [34. Technical Appendix F — Design System Tokens (tokens.ts) & Headless WebP Media Pipeline](#34-technical-appendix-f--design-system-tokens-tokensts--headless-webp-media-pipeline)
- [35. Technical Appendix G — Architectural Budget Enforcement Logic (check-budgets.mjs)](#35-technical-appendix-g--architectural-budget-enforcement-logic-check-budgetsmjs)
- [36. Technical Appendix H — Production Deployment & Operations Checklist](#36-technical-appendix-h--production-deployment--operations-checklist)
- [37. Technical Appendix I — Client Booking State Machine & CI/CD Quality Pipeline](#37-technical-appendix-i--client-booking-state-machine--cicd-quality-pipeline)

</details>

---

## 1. Overview

**Skybook Frontend** (*Beyond the Destination*) was engineered to break away from cluttered, spreadsheet-style airline booking portals. It unifies **editorial global destination discovery**, **smart itinerary comparison**, **interactive 3D/2D widebody cabin exploration**, and **real transactional booking workflows** inside a fast, bilingual, accessible Single Page Application.

Three engineering principles anchor every frontend decision:
- **Zero Trade-Off Between 3D Craft and Performance:** Both **Airbus A380-800 Prestige** and **Boeing 777-300ER Sovereign** are synthesized procedurally in Three.js inside a lazy-loaded `three` chunk — keeping the main entry bundle at **`98.67 KB` gzip** with zero multi-megabyte `.glb` downloads.
- **Accessibility as a First-Class Requirement (WCAG 2.1 AA):** No traveler is blocked if they rely on keyboard navigation or lack WebGL hardware. `SeatDeckMap2D` provides full arrow-key traversal (`useRovingTabIndex`), dialogs enforce focus trapping (`useFocusTrap`), and any WebGL error degrades automatically to 2D without breaking the checkout flow.
- **Script-Enforced Architectural Discipline (`check:arch`):** Hard limits of `< 500` lines per TypeScript/TSX file, **0 explicit `any` escapes**, main chunk `<= 120 KB` gzip, and optimized WebP library `<= 5.5 MB` are automatically verified in CI.

---

## 2. Core Capabilities & 20 Global Hubs Matrix

### Core Product Pillars
1. **Full-Viewport Editorial Home (`/`):** Hero carousel with unique per-destination narratives, quick search bar, regional showcase, curated collections (*Architecture*, *Culinary*, *Horizons*), fleet comparison, and *Beyond the Flight* stories.
2. **Destination Discovery (`/destinations` & `/destinations/:code`):** 5-region filter, interactive `GlobalRouteMap` across 20 hubs, coordinates, architectural highlights, cultural landmarks, bespoke editorial photography with zero repetitions, and direct flight search links.
3. **Flight Search & Comparison (`/flights`):** One-way and round-trip search, advanced filters (`airline`, `maxPrice`, `maxStops`, sorting), instant `USD` / `BRL` / `EUR` switching, and side-by-side 3-flight `FlightCompareDrawer`.
4. **3D/2D Cabin Explorer (`/aircraft` & `/flights/:flightId/seats`):** Interactive cutaway for **A380-800** (`66` seats) and **B777-300ER** (`76` seats), **Daylight / Golden Hour / Starlit Night** skies, triple-bay **Window View** (`Forward / Over Wing / Aft` + shade & smart tint + cruise telemetry), focus-trapped fullscreen (`Esc` to exit), accessible 2D deck map with direct window preview CTA, and live SSE seat updates.
5. **Manifest, Onboard Rituals & Checkout (`/flights/:flightId/passengers` & `/checkout/:reservationId`):** Zod-validated manifest (1–6 travelers), `OnboardPreferencesPanel`, geodesic SVG `RouteMapSvg`, and idempotent sandbox checkout (working both against live `:8080` API and offline interactive demo mode).
6. **Digital Pass Wallet & Travel Companion (`/boarding-passes`, `/auth/*` & `/profile`):** `SKYBOOK-V2` QR code, HMAC-SHA256 verifier, `.ics` calendar export, lazy `jsPDF` export, `TravelTimeline`, holographic 3D `Passe Digital Horizon` auth showcase, and `ConfirmDialog`-protected cancellation.

### Complete 20 Global Hubs Matrix
| IATA Code | City / Hub | Region | Editorial Catalog Focus |
|:---:|---|---|---|
| **`HND`** | Tokyo (Haneda) | Asia | Minimalist architecture, culinary precision, and urban sanctuaries |
| **`SIN`** | Singapore (Changi) | Asia | Biophilic architecture, sky gardens, and transoceanic connectivity |
| **`PVG`** | Shanghai (Pudong) | Asia | Pudong futuristic skyline, Bund heritage, and avant-garde cuisine |
| **`ICN`** | Seoul (Incheon) | Asia | Joseon palaces, Bukchon design studios, and vibrant late-night dining |
| **`CDG`** | Paris (Charles de Gaulle) | Europe | Fine gastronomy, Louvre heritage, and Parisian boulevards |
| **`LHR`** | London (Heathrow) | Europe | Contemporary British heritage, Westminster landmarks, and classic hospitality |
| **`FCO`** | Rome (Fiumicino) | Europe | Millennia of architectural heritage and Mediterranean dining |
| **`ZRH`** | Zurich | Europe | Alpine design, Swiss precision, and lakeside calm |
| **`LIS`** | Lisbon (Humberto Delgado) | Europe | Atlantic light, Praia da Ursa cliffs, and coastal cuisine |
| **`KRK`** | Kraków | Europe | Wawel Castle heritage, Gothic squares, and Central European charm |
| **`SVO`** | Moscow (Sheremetyevo) | Europe | Monumental Bolshoi & Kremlin landmarks and cultural halls |
| **`DXB`** | Dubai | Middle East | Futuristic desert engineering and ultra-luxury hospitality |
| **`DOH`** | Doha (Hamad) | Middle East | Waterfront contemporary museums and modern Islamic architecture |
| **`RUH`** | Riyadh (King Khalid) | Middle East | Modern desert oases, Diriyah heritage, and expanding skyline |
| **`JFK`** | New York | Americas | Global cultural capital, iconic skyline, and fine dining |
| **`LAX`** | Los Angeles | Americas | Pacific coast, modernist architecture, and cinema heritage |
| **`GRU`** | São Paulo (Guarulhos) | Americas | South American creative hub, signature gastronomy, and brutalist design |
| **`SYD`** | Sydney | Oceania | Iconic harbor, sculptural opera house, and coastal living |
| **`AKL`** | Auckland | Oceania | City of Sails, volcanic landscapes, and Maori heritage |
| **`OOL`** | Gold Coast | Oceania | Golden subtropical coastline, surf culture, and rainforest reserves |

---

## 3. System, State & Real-Time Architecture

```mermaid
flowchart TD
    subgraph Shell ["App Shell, Routing & Resilience Boundaries"]
        Router["React Router 7 (12 Lazy Routes + NotFound)"]
        ErrB["AppErrorBoundary + ToastViewport"]
        Theme["ThemeProvider (Light / Dark / System Tokens)"]
    end

    subgraph State ["State Management & Validation"]
        Query["TanStack Query 5.71 (Remote Cache & Invalidation)"]
        Stores["Zustand 5.0 (auth, booking, currency, theme, toast, locale)"]
        Forms["React Hook Form 7.55 + Zod 3.24 Schemas"]
    end

    subgraph Transport ["Network, Tracing & SSE Stream Layer"]
        Http["httpClient.ts (W3C traceparent, 15s Timeout, AbortSignal, ApiClientError)"]
        Sse["useSeatStream.ts (EventSource + Exponential Backoff)"]
        Preview["Preview Fallback Catalog (Graceful Operation without Backend)"]
    end

    subgraph Visual ["Procedural 3D Engine, Accessible 2D & Exporters"]
        Stage3D["SkybookStage3D (Lazy R3F + airbusGeometry.ts)"]
        WebGLB["WebGLErrorBoundary -> SeatDeckMap2D (WCAG 2.1 AA Keyboard)"]
        Pdf["exportBoardingPassPdf.ts (On-Demand Dynamic jsPDF Import)"]
        Ics["calendarExport.ts (.ics) + BoardingPassVerifier (HMAC-SHA256)"]
    end

    Router -->|"1. Mount"| ErrB --> Theme
    Theme -->|"2a. Server Data"| Query
    Theme -->|"2b. UI State"| Stores
    Theme -->|"2c. Validation"| Forms
    Query -->|"3a. REST + Bearer"| Http
    Http -.->|"3b. Backend Offline"| Preview
    Sse -->|"4. Patch Live Seats"| Query
    Stage3D -->|"5. Safe Fallback"| WebGLB
    Theme -->|"6. Explicit Click"| Pdf
    Theme -->|"7. Calendar / QR"| Ics
```

---

## 4. Feature-Driven Modular Architecture & Style Isolation

```text
src/
├── app/            # App.tsx (QueryClientProvider, ThemeProvider, AppErrorBoundary) + routes.tsx
├── core/
│   ├── api/        # httpClient.ts + typed domain REST clients
│   ├── catalog/    # 16 hubs, collections, A380/B777 fleet specs, WebP media helpers
│   ├── i18n/       # translations.en.ts, translations.pt.ts, heroSlides, useLocalizedCatalog, localeStore
│   ├── store/      # authStore, bookingStore, currencyStore, themeStore, toastStore
│   ├── telemetry/  # webVitals.ts (LCP, CLS, INP)
│   └── types/      # Strict TypeScript DTOs aligned with Spring Boot REST API
├── features/       # 13 self-contained vertical domains (with *.styles.ts and co-located tests)
└── shared/         # Base components (Navbar, Footer, Primitives, ConfirmDialog, Stepper, Boundaries),
                    # Accessible hooks (useFocusTrap, useRovingTabIndex, useWebGLSupport), Theme & Utils
```

> [!NOTE]
> **Strict Style & Size Separation:** Rich UI views isolate `styled-components` blocks in dedicated `*.styles.ts` files and extract reusable logic into pure hooks/utilities — keeping **100% of all 142 source files strictly under 500 lines** (`0` oversized files in `check:arch`).

---

## 5. Domain & Client State Model

```mermaid
classDiagram
    class AuthStore {
        +String token
        +UserProfile user
        +Boolean isAuthenticated
        +setSession(token, user)
        +clearSession()
    }

    class BookingStore {
        +String flightId
        +String[] selectedSeats
        +String holdExpiresAt
        +String mealPreference
        +String groundPrivilege
        +toggleSeat(seatNumber)
        +setPreferences(meal, ground)
        +reset()
    }

    class CurrencyStore {
        +CurrencyCode currency
        +Record rates
        +setCurrency(code)
        +setRates(rates)
        +formatPrice(usdAmount) String
    }

    class LocaleStore {
        +Locale locale
        +setLocale(locale)
        +toggleLocale()
    }

    class Flight {
        +String id
        +String flightNumber
        +String originCode
        +String destinationCode
        +Number basePrice
        +String aircraftModel
        +Number stops
    }

    class Seat {
        +String seatNumber
        +CabinClass cabinClass
        +SeatStatus status
        +Boolean heldByCurrentUser
        +Number extraPrice
    }

    class BoardingPass {
        +String id
        +String bookingCode
        +String passengerName
        +String seatNumber
        +String boardingGroup
        +String qrPayload
    }

    AuthStore --> BookingStore : guards checkout
    BookingStore --> Flight : references flight
    Flight "1" --> "many" Seat : 3D / 2D deck
    BookingStore --> BoardingPass : issued post-payment
    CurrencyStore --> Flight : formats fares
    LocaleStore --> Flight : localizes labels
```

---

## 6. Client Business Invariants, Zod Schemas & Fare Formula

1. **Auth Schemas (`src/features/auth/auth.schema.ts`):** Validates email syntax and minimum password strength synchronously before issuing network calls.
2. **Passenger Manifest Schema (`src/features/passengers/passengers.schema.ts`):** Enforces **1–6 travelers** matching active seat holds, required full name, nationality, required document number, and strictly past `birthDate`.
3. **Domain-Mirrored Fare Estimation (`src/shared/utils/fare.ts`):**

$$\text{Estimate}_{\text{currency}} = \left(\sum_{i=1}^{n} \left(P_{\text{base}} \cdot M(\text{cabin}_i) + E_i\right)\right) \cdot R_{\text{USD}\to\text{currency}}$$

Where $M(\text{ECONOMY}) = 1.00$, $M(\text{PREMIUM\_ECONOMY}) = 1.45$, $M(\text{BUSINESS}) = 2.60$, and $M(\text{FIRST}) = 4.50$. The backend always computes and locks the final authoritative amount upon reservation creation.

---

## 7. Bilingual i18n Engine (100% Recursive EN / PT-BR Parity)

Skybook supports instant runtime switching between **English (`en`)** and **Brazilian Portuguese (`pt-BR`)** covering UI copy, validation errors, Hero narratives, and all 16 destination guides:
- `translations.en.ts` and `translations.pt.ts` share strict TypeScript key structures.
- `heroSlides.ts` and `useLocalizedCatalog.ts` localize all editorial narratives per destination.
- `catalogAndI18n.contract.test.ts` recursively traverses every leaf node across both locales to guarantee **100% key equality** and **100% interpolated placeholder parity** (`{city}`, `{count}`, `{max}`, etc.).

---

## 8. Local Storage & Pre-Hydration Anti-Flash Architecture

| Storage Key | Owning Store | Purpose |
|---|---|---|
| `skybook_theme` | `themeStore` | Active theme mode (`light`, `dark`, `system`) |
| `skybook_locale` | `localeStore` | Active language (`en` or `pt-BR`) |
| `skybook_currency` | `currencyStore` | Display currency (`USD`, `BRL`, `EUR`) |
| Auth / Booking State | `authStore` / `bookingStore` | Resilient session and itinerary progress persistence |

Before React hydrates, an inline synchronous script in [`index.html`](index.html) reads `skybook_theme` (or `prefers-color-scheme`) and applies `data-theme` to `<html>`, eliminating light/dark flash on load (FOUC).

---

## 9. HTTP Client, W3C traceparent Propagation & Composable Timeout

[`src/core/api/httpClient.ts`](src/core/api/httpClient.ts) standardizes every REST request:
1. **W3C `traceparent` Injection:** Generates `00-<32-hex-traceId>-<16-hex-spanId>-01` headers for end-to-end correlation from browser clicks into Spring Boot MDC logs and Outbox CloudEvents.
2. **Composable `AbortSignal` + 15s Timeout:** Combines router/Query cancellation signals with a strict 15-second timeout to eliminate hung requests on degraded networks.
3. **Automatic `401` Session Clearing:** Injects `Authorization: Bearer <token>` and clears stale auth state immediately on `401 Unauthorized`.
4. **Typed `ApiClientError`:** Surfaces `status`, `code`, `message`, `traceId`, and `fieldErrors` cleanly to UI forms and accessible toasts.

---

## 10. Real-Time SSE Synchronization & Offline Preview Mode

```mermaid
sequenceDiagram
    autonumber
    actor Traveler as Traveler
    participant UI as CabinExplorerSeatPage
    participant SSE as useSeatStream (EventSource)
    participant API as Skybook Backend (:8080)
    participant Preview as Preview Fallback

    Traveler->>UI: Opens /flights/{flightId}/seats
    UI->>API: GET /api/v1/flights/{id}/seats
    alt Backend Available
        API-->>UI: Initial cabin seat map
        UI->>SSE: Connects GET /api/v1/flights/{id}/seats/stream
        API-->>SSE: Event seat.status.changed (12A -> HELD)
        SSE->>UI: Patches TanStack Query cache immediately
        Note over SSE: On disconnect: automatic exponential backoff reconnect
    else Backend Offline / Unreachable
        API--xUI: Network error / timeout
        UI->>Preview: Renders realistic A380/B777 preview deck with non-intrusive notice banner
    end
```

---

## 11. Procedural 3D Aviation Engine (A380-800 & B777-300ER)

[`src/features/immersive-3d/airbusGeometry.ts`](src/features/immersive-3d/airbusGeometry.ts) synthesizes complete widebody aircraft geometry in pure TypeScript on `THREE.BufferGeometry`:
- **Split Lofted Fuselage:** Lower hull + removable upper cutaway shell tailored for both **Airbus A380-800 Prestige** and **Boeing 777-300ER Sovereign**.
- **Cockpit Windshield Glazing & Frames:** Geometrically aligned nose glazing.
- **Symmetrical Airfoil Wings & Empennage:** Mirrored port/starboard wings (`1.00` vs. `0.94` span scaling for B777), stabilizers, vertical tail fin, wingtip fences / raked wingtips, and `LatheGeometry` engine nacelles.
- **Atmosphere & Camera Presets:** Instant switch between **Daylight** and **Golden Hour** lighting plus focus-trapped fullscreen 3D (`Esc` exits cleanly).
- **White-Box Math Verification:** [`airbusGeometry.whitebox.test.ts`](src/features/immersive-3d/airbusGeometry.whitebox.test.ts) verifies finite non-`NaN` vertex coordinates, valid normals, and geometric symmetry.

---

## 12. WebGL Resilience & Accessible 2D Cabin Deck Map

Corporate laptops, VMs without GPU acceleration, or budget mobile devices can fail when initializing WebGL contexts. Skybook removes WebGL as a single point of failure across 3 layers:
1. **Upfront Capability Detection (`useWebGLSupport`):** Safely probes WebGL support prior to mounting the React Three Fiber canvas.
2. **Dedicated Error Boundary (`WebGLErrorBoundary`):** Catches any 3D initialization exception or context-loss event and automatically transitions to the 2D deck without disrupting the surrounding page.
3. **Keyboard-Operable 2D Deck (`SeatDeckMap2D`):** Renders every cabin section and seat row with WCAG AA contrast, arrow-key navigation (`useRovingTabIndex`), descriptive ARIA labels (seat number, cabin, availability, extra fee), and full selection parity with the 3D stage.

---

## 13. Design System, WCAG 2.1 AA & 2026 Foldable Responsiveness

### Typography Scale & Tokens (`src/shared/theme/tokens.ts`)
- **`Fraunces`:** Editorial display serif for destination headlines, narratives, and hero statements.
- **`Plus Jakarta Sans`:** Clean geometric UI sans for forms, search filters, and navigation controls.
- **`JetBrains Mono`:** Precision monospace for IATA codes, flight times, seat identifiers, fares, and `SKYBOOK-V2` signatures.

### WCAG 2.1 AA Checklist Implemented
- Skip-to-content link (`hasSkipLink: true`).
- Semantic page landmarks (`<main>`, `<footer>`, `<nav>`) verified on every route.
- `useRovingTabIndex` across 2D cabin grids; `useFocusTrap` across dialogs, `ConfirmDialog`, drawers, and 3D fullscreen mode.
- `prefers-reduced-motion` support tempering animations and camera transitions.
- ARIA live regions announcing seat hold changes, validation feedback, toasts, and countdown timers.

### Playwright Verified 5-Viewport Responsive Matrix (0px Overflow)
| Device Profile | Viewport | Horizontal Overflow | `main` / `footer` / `skip` | CLS | Runtime Errors |
|---|---|---|:---:|:---:|:---:|
| **Desktop** | `1440 × 900` | **0 px** | OK | **0** | **0** |
| **Ultrawide** | `2560 × 1080` | **0 px** | OK | **0** | **0** |
| **Mobile** | `390 × 844` | **0 px** | OK | **0** | **0** |
| **Foldable Cover Screen** | `344 × 882` | **0 px** | OK | **0** | **0** |
| **Foldable Inner Screen** | `717 × 512` | **0 px** | OK | **0** | **0** |

---

## 14. Digital Wallet, SKYBOOK-V2 HMAC Verifier, `.ics` Calendar & Lazy PDF

- **Cryptographic Verifier (`BoardingPassVerifier.tsx`):** Validates `SKYBOOK-V2` QR payloads against `POST /api/v1/boarding-passes/verify` (backend HMAC-SHA256 `BoardingPassSigner`) with clear authenticity or tampering feedback.
- **Calendar Export (`calendarExport.ts`):** Generates standards-compliant RFC 5545 `.ics` calendar events directly in the browser with flight code, airports, UTC times, and PNR code.
- **On-Demand Lazy PDF (`exportBoardingPassPdf.ts`):** Dynamically imports `const { jsPDF } = await import('jspdf')` only when the traveler explicitly clicks **Export PDF**, keeping initial `/boarding-passes` loads fast.

---

## 15. Client Failure Scenarios & Resilience Matrix

| # | Failure Scenario | Expected Behavior | Skybook Frontend Guarantee |
|---|---|---|---|
| **1** | **Backend `:8080` offline** | Discovery, search, and explorer stay navigable | Graceful preview mode with non-intrusive notice banner |
| **2** | **Device without WebGL GPU** | Seat selection never blocks | `useWebGLSupport` renders `SeatDeckMap2D` directly |
| **3** | **Runtime WebGL context crash** | Failure isolated without crashing page | `WebGLErrorBoundary` catches error and switches to 2D fallback |
| **4** | **Transient SSE disconnect** | No reconnect storm or frozen deck | `useSeatStream` reconnects automatically with exponential backoff |
| **5** | **Expired JWT (`401`)** | Prevents zombie authenticated state | `httpClient.ts` clears session and `RequireAuth` redirects preserving `location.state.from` |
| **6** | **Slow API (> 15s) or route change** | Eliminates stale response race conditions | Composed `AbortSignal` + 15-second timeout in `httpClient.ts` |
| **7** | **API validation or `409` conflict** | Actionable feedback in active locale | `ApiClientError` exposes `code`, `fieldErrors`, and accessible toast |
| **8** | **Unhandled React render error** | Clean recovery instead of blank screen | `AppErrorBoundary` isolates crashes with a recovery control |
| **9** | **Blocked `localStorage` / private mode** | App boots normally | Defensive storage wrappers fall back cleanly to in-memory defaults |
| **10** | **Unknown URL route** | Graceful navigation recovery | Wildcard `*` route renders editorial `NotFoundPage` |

---

## 16. End-to-End Traveler Journey (Frontend <-> Backend)

```mermaid
sequenceDiagram
    autonumber
    actor Traveler as Traveler
    participant FE as Skybook Frontend (React 19)
    participant API as Skybook Backend (Java 21)

    Traveler->>FE: Explores 16 destinations (/) & searches flight (/flights)
    FE->>API: GET /api/v1/flights?origin=GRU&destination=HND
    API-->>FE: Paginated flights (A380 / B777)

    Traveler->>FE: Opens 3D/2D map (/flights/{id}/seats) & selects 12A
    FE->>API: GET /seats + SSE /seats/stream + POST /seats/hold (JWT)
    API-->>FE: 200 OK (holdExpiresAt = +10 min) + SSE HELD event

    Traveler->>FE: Fills Zod manifest & onboard preferences (/passengers)
    FE->>API: POST /api/v1/reservations (currency=BRL)
    API-->>FE: 201 Created (bookingCode, authoritative total, masked PII)

    Traveler->>FE: Submits payment (/checkout/{reservationId})
    FE->>API: POST /api/v1/payments (Idempotency-Key)
    API-->>FE: 200 OK (SUCCEEDED)

    Traveler->>FE: Opens wallet (/boarding-passes), verifies QR / exports PDF
    FE->>API: GET /api/v1/boarding-passes + POST /verify
    API-->>FE: Valid SKYBOOK-V2 HMAC-SHA256 signature
```

---

## 17. Complete Route & Screen Inventory (Code-Splitting)

Configured in [`src/app/routes.tsx`](src/app/routes.tsx) using `React.lazy` + `Suspense` and `RequireAuth`:

| Route | Component | Auth | Chunk | Key Capabilities |
|---|---|:---:|:---:|---|
| `/` | `HomePage` | Public | Entry | Full-viewport Hero with per-destination narratives, quick search, collections, fleet, and stories |
| `/destinations` | `DestinationDiscoveryPage` | Public | Lazy | 16 global hubs filterable by region + interactive `GlobalRouteMap` |
| `/destinations/:code` | `DestinationDetailPage` | Public | Lazy | Full city guide, coordinates, landmarks, local experiences, and direct flight CTA |
| `/flights` | `FlightSearchPage` | Public | Lazy | One-way/round-trip search, filters, multi-currency, and 3-flight `FlightCompareDrawer` |
| `/aircraft` | `AircraftExplorerPage` | Public | Lazy | Standalone 3D/2D explorer for **A380-800** & **B777-300ER** with Daylight / Golden Hour |
| `/flights/:flightId/seats` | `CabinExplorerSeatPage` | Public / JWT | Lazy | 3D cutaway + 2D keyboard deck, live SSE, fare estimation, and hold countdown |
| `/flights/:flightId/passengers` | `PassengersPage` | **JWT** | Lazy | Zod-validated manifest (1–6 travelers), `OnboardPreferencesPanel`, and `RouteMapSvg` |
| `/checkout/:reservationId` | `CheckoutPage` | **JWT** | Lazy | Server-authoritative summary, live hold countdown, sandbox outcome toggle, and idempotent payment |
| `/boarding-passes` | `BoardingPassesPage` | **JWT** | Lazy | Digital wallet, QR code, `SKYBOOK-V2` verifier, `.ics`, and lazy PDF export |
| `/boarding-passes/:reservationId` | `BoardingPassesPage` | **JWT** | Lazy | Reservation-scoped boarding pass view |
| `/profile` | `ProfilePage` | **JWT** | Lazy | Travel companion with `TravelTimeline`, upcoming/history tabs, `ConfirmDialog`, and profile editor |
| `/auth/login` & `/auth/register` | `LoginPage` / `RegisterPage` | Public | Lazy | Split-screen editorial auth preserving redirect origin |
| `*` | `NotFoundPage` | Public | Lazy | Editorial 404 screen with quick navigation |

---

## 18. Core Web Vitals Telemetry & Performance Engineering

- **Strategic Code-Splitting ([`vite.config.ts`](vite.config.ts)):** Dedicated `manualChunks` for `three` (`three`, `@react-three/fiber`, `@react-three/drei`) and `pdf` (`jspdf`), keeping the entry chunk at **`84.83 KB` gzip** (30% under the `120 KB` ceiling).
- **Responsive WebP Pipeline (`scripts/optimize-images.mjs`):** Converts all editorial photography into optimized `/images/opt/` variants, keeping the entire 1280w WebP library at **`3.85 MB`** (under the `5.5 MB` ceiling).
- **Native Web Vitals Instrumentation (`src/core/telemetry/webVitals.ts`):** Observes `LCP`, `CLS`, and `INP` via browser `PerformanceObserver` (observed during v5 E2E audit: **CLS `0`**, **LCP `572 ms`**, **INP `400 ms`**).

---

## 19. Repository Structure

```text
skybook-frontend/
├── .github/workflows/
│   └── ci.yml                            # Typecheck, Vitest, Build, check:arch, Playwright E2E, Trivy
├── e2e/
│   ├── booking-flow.spec.ts              # End-to-end navigation & booking workflow
│   ├── editorial-experience.spec.ts      # Destination discovery, i18n & fleet showcase
│   └── distinguished-blackbox.spec.ts    # Multi-viewport black-box verification
├── public/images/                        # Editorial photography + WebP variants (/images/opt/)
├── scripts/
│   ├── check-budgets.mjs                 # Automated architecture budget gate
│   └── optimize-images.mjs               # Responsive WebP optimization pipeline
├── src/                                  # 142 TypeScript/TSX files (0 >= 500 lines, 0 any)
│   ├── app/                              # App.tsx, routes.tsx
│   ├── core/                             # api, catalog, i18n, store, telemetry, types
│   ├── features/                         # 13 vertical product domains
│   ├── shared/                           # components, hooks, theme, utils
│   └── test/                             # setup.ts (Vitest + Testing Library)
├── .dockerignore                         # Excludes node_modules, dist, .git and test outputs
├── .env.example
├── Dockerfile                            # Multi-stage node:22-alpine (dev Vite HMR + prod nginx:1.27)
├── docker-compose.dev.yml                # Standalone dev container (Bind Mount + /app/node_modules + Compose Watch)
├── index.html                            # Fonts + pre-hydration anti-flash script
├── nginx.conf                            # Immutable cache, /api/ SSE proxy, 4 security headers
├── package.json
├── playwright.config.ts                  # Deterministic webServer startup
├── tsconfig.json                         # strict: true
└── vite.config.ts                        # manualChunks (three, pdf) + Vitest jsdom
```

---

## 20. Complete Technology Stack

| Technology | Project Version | Ecosystem Purpose |
|---|---|---|
| **React & React DOM** | 19.1.0 | Declarative UI, `Suspense`, and route code-splitting |
| **TypeScript** | 5.8.2 (`strict`) | Strict static typing with **0 explicit `any` escapes** |
| **Vite** | 6.2.5 | ESM bundler, manual chunks (`three`, `pdf`), `/api` dev proxy |
| **Three.js / R3F / Drei** | 0.175.0 / 9.1.0 / 10.0.4 | Procedural 3D widebody engine (A380-800 & B777-300ER) |
| **Styled Components** | 6.1.17 | Token-driven design system & style isolation |
| **React Router DOM** | 7.5.0 | SPA routing with `RequireAuth` route guards |
| **TanStack Query** | 5.71.5 | Server cache, retries, and invalidation |
| **Zustand** | 5.0.3 | Lightweight synchronous UI micro-stores |
| **React Hook Form & Zod** | 7.55.0 / 3.24.2 | Schema-validated forms with zero unnecessary re-renders |
| **jsPDF & qrcode.react** | 4.2.1 / 4.2.0 | Vector QR Code + lazy-loaded on-demand PDF export |
| **Vitest & Testing Library** | 3.1.1 / 16.3.0 | 32 suites / 69 unit, contract, white-box, and black-box tests |
| **Playwright** | 1.65.1 | Multi-viewport E2E (Desktop, Ultrawide, Mobile & Foldables) |

---

## 21. Automated Testing Strategy (Vitest & Playwright)

```text
Verified Results (Typecheck + Build + Budgets + Vitest + Playwright):
  TypeScript (tsc --noEmit):    0 errors
  Vite Production Build:        2,593 modules built cleanly
  check:arch (Budgets Gate):    142 files | 0 >= 500 lines | 0 any | Main 84.83 KB gzip | WebP 3.85 MB
  Full Vitest Suite:            32 / 32 suites PASSED | 69 / 69 tests PASSED (0 failures)
  Playwright 5-Viewport E2E:    5 / 5 viewports 0px overflow | CLS 0 | LCP 572ms | INP 400ms | 0 runtime errors
```

| Test Layer | Representative Suites | Coverage Scope |
|---|---|---|
| **Zod Schemas** | `auth.schema.test.ts`, `passengers.schema.test.ts` | Login, register, and 1–6 passenger manifest contracts (`birthDate` in past) |
| **Zustand Stores** | `stores.whitebox.test.ts` | `authStore`, `bookingStore`, `currencyStore`, `themeStore`, `toastStore`, `localeStore` |
| **Catalog & i18n Parity** | `catalogAndI18n.contract.test.ts` | 16 global hubs, media integrity, and 100% recursive EN/PT-BR parity |
| **API & SSE Contracts** | `apiClients.contract.test.ts`, `httpClient` & `useSeatStream` tests | W3C `traceparent`, 15s timeout, `401` clearing, SSE backoff reconnect |
| **3D Geometry (White-Box)** | `airbusGeometry.whitebox.test.ts` | Finite non-`NaN` vertices, valid normals, and A380 vs. B777 (`0.94`) span ratio |
| **Hooks & Utilities** | `utilsAndHooks.whitebox.test.tsx` | Multi-currency formatting, `fare.ts`, `.ics`, `useRovingTabIndex`, `useFocusTrap`, `useWebGLSupport` |
| **Black-Box UI** | `AuthPages.blackbox.test.tsx`, `FlightSearchUi.blackbox.test.tsx`, `JourneyAndSeatUi.blackbox.test.tsx`, `BoundariesAndShell.blackbox.test.tsx` | Login/register flows, flight search/compare, onboard preferences, 2D deck, boundaries, and shell |

---

## 22. Architectural Budget Gate (`check-budgets.mjs`)

| Enforced Rule | Configured Limit | Verified Value | Status |
|---|---|:---:|:---:|
| **Max lines per file under `src/`** | `< 500 lines` | `0` files &ge; 500 lines (across `142` files) | PASS |
| **Explicit type escapes (`as any` / `: any`)** | `0` | **`0`** | PASS |
| **Main entry `index-*.js` gzip size** | `&le; 120 KB` | **`84.83 KB`** | PASS |
| **Optimized 1280w WebP library** | `&le; 5.5 MB` | **`3.85 MB`** | PASS |

---

## 23. Edge Containerization & Nginx Hardening

```mermaid
graph TD
    Browser["Browser (Desktop / Mobile / Foldable)"] -->|"HTTP :8080 / :3000"| Nginx["nginx-unprivileged:1.27-alpine (Non-Root + Gzip + 4 Security Headers)"]
    Nginx -->|"/assets/* (1y immutable)"| Static["SPA Dist Bundle (84.83 KB gzip)"]
    Nginx -->|"/images/opt/* (30d cache)"| Media["WebP Library (3.85 MB)"]
    Nginx -->|"/api/* (proxy_buffering off, 360s)"| Backend["Skybook Backend (:8080 REST + SSE)"]
```

```nginx
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

location /api/ {
    proxy_pass http://backend:8080;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_buffering off;
    proxy_read_timeout 360s;
}
```

---

## 24. CI/CD Pipeline & Deterministic Playwright `webServer`

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) + [`playwright.config.ts`](playwright.config.ts) enforce 6 automated stages:
1. `npm run typecheck` (`tsc --noEmit`).
2. `npm test` (32 Vitest suites / 69 tests).
3. `npm run build` (`tsc -b && vite build`).
4. `npm run check:arch` (file length, zero `any`, gzip & WebP budgets).
5. `npm run test:e2e` using Playwright's deterministic `webServer` readiness check (zero fragile `sleep`).
6. Trivy repository security scan.

---

## 25. Getting Started, Scripts & Environment Variables

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:5173 with /api -> localhost:8080 proxy)
npm run dev

# 2b. Or run in Docker Dev mode (Bind Mount + Vite HMR + isolated /app/node_modules)
docker compose -f docker-compose.dev.yml up --build
# Or with Compose Watch:
docker compose -f docker-compose.dev.yml watch

# 3. Run all local quality gates
npm run typecheck        # Strict TypeScript check (tsc --noEmit)
npm test                 # Vitest suite (32 suites / 69 tests)
npm run build            # Production Vite build (2,593 modules)
npm run check:arch       # Budget gate (< 500 lines, 0 any, gzip <= 120 KB, WebP <= 5.5 MB)
npm run test:e2e         # Playwright E2E with deterministic webServer startup
npm run optimize:images  # Responsive WebP optimization
```

| Environment Variable | Local Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `/api/v1` (or `http://localhost:8080/api/v1` via `.env.example`) | Base URL for Skybook Backend API |
| `VITE_PROXY_TARGET` | `http://localhost:8080` (`http://backend:8080` in Docker Compose) | Dev proxy target for `/api` requests |
| `CHOKIDAR_USEPOLLING` | `false` (`true` in Docker Dev on Windows) | Enables polling file watcher for reliable container hot reload |
| `E2E_BASE_URL` | `http://localhost:5173` (managed by Playwright `webServer`) | Target URL for E2E specs |

---

## 26. Architectural Decisions & Deliberate Scope (Anti-Overengineering)

- **Why Procedural Three.js instead of multi-megabyte `.glb` assets?** Keeps geometry deterministic, lightweight, instantly configurable for **A380-800** & **B777-300ER**, and 100% mathematically unit-testable in Vitest.
- **Why TanStack Query + Zustand instead of Redux / GraphQL / Micro-Frontends?** Clean separation between remote cache and synchronous UI stores keeps the entry bundle at **`84.83 KB` gzip**, zero boilerplate, and zero files &ge; 500 lines.
- **Why On-Demand `jsPDF` (`await import('jspdf')`)?** Avoids loading PDF generation chunks when travelers only open `/boarding-passes` to show or verify their `SKYBOOK-V2` QR Code.
- **Why `styled-components` isolated into `*.styles.ts`?** Enables full Light/Dark/System token theming while keeping TSX views readable and compact.

---

## 27. Technical Review & Quality Gate (Distinguished Audit v5)

```text
==================================================================
          SKYBOOK FRONTEND — DISTINGUISHED AUDIT v5 GATE
==================================================================
  TYPESCRIPT STRICT:    0 ERRORS | 0 EXPLICIT 'any'
  VITE BUILD:           2,593 MODULES BUILT CLEANLY
  ARCHITECTURE GATE:    142 FILES | 0 >= 500 LINES | 84.83 KB GZIP
  MEDIA BUDGET:         3.85 MB WEBP (LIMIT 5.5 MB)
  VITEST SUITE:         32 / 32 SUITES | 69 / 69 TESTS PASSING
  PLAYWRIGHT 5-VIEW:    0px OVERFLOW | CLS 0 | 0 RUNTIME ERRORS
  EDGE SECURITY:        4 NGINX HEADERS + SSE PROXY HARDENED
  STATUS:               VERIFIED / PRODUCTION-READY SPA
==================================================================
```

---

## 28. Roadmap & Author

- [x] Editorial catalog of 16 global hubs with 100% recursive EN / PT-BR parity.
- [x] Procedural 3D engine (A380-800 Prestige & B777-300ER Sovereign) + WCAG 2.1 AA 2D fallback.
- [x] Live SSE sync, `SKYBOOK-V2` HMAC verifier, `.ics` export, and lazy-loaded `jsPDF`.
- [x] Automated budgets (`check:arch`), 5-viewport Playwright E2E (including foldables), and hardened Nginx edge.
- [ ] Installable PWA mode with offline caching of issued boarding passes.
- [ ] Multi-leg connection comparison with interactive geodesic route overlay.

**Author:** Yuri Vieira  
**GitHub:** [https://github.com/DevYuriVieira](https://github.com/DevYuriVieira)

---

## 29. Technical Appendix A — Procedural 3D Spec, Theme Tokens & WCAG Keyboard Matrix

### 29.1 Procedural Geometry Components in [`src/features/immersive-3d/airbusGeometry.ts`](src/features/immersive-3d/airbusGeometry.ts)

| 3D Component | Mathematical Technique | A380-800 Prestige vs. B777-300ER Sovereign Differentiation |
|---|---|---|
| **Lower & Upper Fuselage** | Parametric lofting with removable cutaway upper shell | Double-deck widebody profile (A380) vs. long twin-engine widebody (B777) |
| **Cockpit Windshield & Frames** | Glazed panels aligned to aerodynamic nose cone curvature | Calibrated forward flight-deck geometry |
| **Symmetrical Wings (Port/Starboard)** | Airfoil extrusion with exact X-axis symmetry | Proportional span scaling **`1.00`** (A380) vs. **`0.94`** (B777) |
| **Horizontal & Vertical Tail** | Swept trapezoidal lifting surfaces | Proportional stabilizers tuned to fuselage length |
| **Wingtips** | Wingtip fences (A380) & raked wingtips (B777) | Authentic external camera silhouette |
| **Engine Nacelles** | `THREE.LatheGeometry` profile revolution | Quad under-wing nacelles (A380) vs. twin high-bypass nacelles (B777) |

### 29.2 Theme Token Architecture (`src/shared/theme/tokens.ts`)

| Token Category | Light Mode (*Editorial Ivory*) | Dark Mode (*Midnight Cabin*) | Visual Purpose |
|---|---|---|---|
| **Primary Surface** | Warm architectural ivory | Deep nocturnal slate | Long-session reading comfort & AA contrast |
| **Elevated Surface** | Matte paper with subtle border | Darkened glass with hairline edge | Clear card, drawer, and dialog hierarchy |
| **Primary Accent** | Aviation emerald / champagne gold | Soft gold / luminous emerald | Primary CTAs, selected seats, focus rings |
| **Seat Statuses** | Available / Selected / Held / Booked | Dedicated high-contrast tokens | Unambiguous distinction across 3D & 2D |
| **Typography** | `Fraunces` · `Plus Jakarta Sans` · `JetBrains Mono` | Same hierarchy with tuned weights | Editorial clarity & aviation telemetry precision |

### 29.3 Keyboard Interaction & ARIA Matrix (WCAG 2.1 AA)

| Widget / Flow | Keyboard Shortcuts | ARIA Semantics & Hooks |
|---|---|---|
| **Global Shell** | Top `Tab` reveals *Skip to content* | `<main>`, `<nav>`, `<footer>`, `aria-current="page"` |
| **2D Deck (`SeatDeckMap2D`)** | Arrow keys (`ArrowUp/Down/Left/Right`), `Enter`/`Space` | `useRovingTabIndex`, `role="grid"` / `aria-pressed`, full seat/cabin/fare label |
| **Modals, Drawers & 3D Fullscreen** | Internal `Tab` loop, `Esc` closes & restores focus | `useFocusTrap`, `role="dialog"`, `aria-modal="true"` |
| **Toasts & Hold Countdown** | Non-intrusive screen-reader announcements | `aria-live="polite"` / `role="status"` |
| **Forms (Auth & Manifest)** | Linear tab order + `Enter` submit | `aria-invalid`, `aria-describedby` linking Zod errors |

---

## 30. Technical Appendix B — API Client Surface, Vite Config & Budget Enforcement

### 30.1 Complete API Client Mapping (`src/core/api/`)

| Client Module | Backend Endpoints Consumed | TanStack Query / Store Behavior | Offline Fallback |
|---|---|---|---|
| `authApi.ts` | `POST /auth/login`, `POST /auth/register`, `GET/PUT /users/me` | Updates `authStore`; clears session on `401` | Clear offline unavailability feedback |
| `airportsApi.ts` | `GET /airports?q=` | `['airports', q]` with extended stale time | Local 16-hub catalog |
| `currencyApi.ts` | `GET /currencies/rates` | Hydrates `currencyStore` (`USD`, `BRL`, `EUR`) | Deterministic local fallback rates |
| `flightsApi.ts` | `GET /flights`, `GET /flights/{id}` | `['flights', filters]` + `['flight', id]` | Realistic A380 & B777 preview flights |
| `seatsApi.ts` | `GET /flights/{id}/seats`, `POST/DELETE /seats/hold`, SSE `/seats/stream` | Instant cache patch via `useSeatStream` | Interactive 3D/2D preview deck |
| `reservationsApi.ts` | `POST /reservations`, `GET /reservations`, `POST /{id}/cancel` | Invalidates reservations & seats on mutation | Typed `ApiClientError` |
| `paymentsApi.ts` | `POST /payments` | Sends unique `idempotencyKey` per attempt | Typed error with safe retry |
| `boardingPassesApi.ts` | `GET /boarding-passes`, `POST /boarding-passes/verify` | Verifies `SKYBOOK-V2` HMAC-SHA256 signature | Local structural validation |

### 30.2 Production Chunks & Vitest Configuration (`vite.config.ts`)

```ts
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  server: {
    port: 5173,
    proxy: { '/api': { target: 'http://localhost:8080', changeOrigin: true } },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          pdf: ['jspdf'],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    testTimeout: 15000,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    exclude: ['e2e/**', 'node_modules/**'],
  },
});
```

### 30.3 Automated Budget Gate Output (`scripts/check-budgets.mjs`)

```text
=== Skybook Principal Architecture Budget Report ===
Source files audited     : 142
Files >= 500 lines       : 0
Explicit any escapes     : 0
Main index.js gzip size  : 84.83 KB (limit: 120 KB)
Optimized 1280w WebP     : 3.85 MB (limit: 5.5 MB)
Architecture budgets PASSED.
```

- **Why this gate matters at Staff level:** Instead of relying on manual code review to catch 1,200-line god components, `as any` escapes, or accidental main-bundle regressions (such as importing `jspdf` or `three` eagerly), `npm run check:arch` enforces architectural hygiene mechanically on every commit and CI run.

---

## 31. Technical Appendix C — Complete 32-Suite Vitest Catalog & 3 Playwright Specs

For full audit traceability, the table below enumerates **all 32 real Vitest test suites** (`69 / 69` tests passing, `0` failures) grouped by engineering concern:

| # | Test File (`src/...`) | Test Type | Scope & Verified Invariants |
|---:|---|---|---|
| 1 | `src/app/App.test.tsx` | Shell Integration | Root app mount, Query/Theme providers, and initial routing |
| 2 | `src/core/api/apiClients.contract.test.ts` | API Contract | Routes, HTTP methods, headers, and serialization across all REST clients |
| 3 | `src/core/api/httpClient.whitebox.test.ts` | White-Box | W3C `traceparent` injection, 15s timeout, `AbortSignal`, `401` clearing, and `ApiClientError` |
| 4 | `src/core/catalog/catalogAndI18n.contract.test.ts` | i18n Contract | 16 global hubs, WebP media integrity, and 100% recursive EN / PT-BR parity |
| 5 | `src/core/i18n/i18nHero.test.tsx` | i18n Integration | Real-time language switching and unique per-slide Hero storytelling |
| 6 | `src/core/store/bookingStore.test.ts` | Store Unit | Seat toggle selection, passenger cap, and atomic booking state reset |
| 7 | `src/core/store/currencyStore.boundary.test.ts` | Boundary | Rounding edge cases, unmapped currencies, and FX fallback safety |
| 8 | `src/core/store/currencyStore.test.ts` | Store Unit | `USD` / `BRL` / `EUR` conversion and locale-aware currency formatting |
| 9 | `src/core/store/stores.whitebox.test.ts` | White-Box | `authStore`, `bookingStore`, `currencyStore`, `themeStore`, `toastStore`, and `localeStore` |
| 10 | `src/core/telemetry/webVitals.test.ts` | Telemetry Unit | Defensive `LCP`, `CLS`, and `INP` observation when `PerformanceObserver` is absent |
| 11 | `src/features/auth/auth.schema.test.ts` | Zod Contract | Email format validation, minimum password strength, and confirmation rules |
| 12 | `src/features/auth/AuthPages.blackbox.test.tsx` | Black-Box UI | Complete `LoginPage`, `RegisterPage`, and `RequireAuth` redirect flows |
| 13 | `src/features/boarding-pass/BoardingPassCard.test.tsx` | UI Component | Digital pass rendering, QR code, `.ics` download, and lazy PDF trigger |
| 14 | `src/features/boarding-pass/BoardingPassVerifier.blackbox.test.tsx` | Black-Box UI | Valid, tampered, and offline `SKYBOOK-V2` cryptographic verification flows |
| 15 | `src/features/destinations/DestinationDiscoveryPage.test.tsx` | UI Component | Filtering all 16 global hubs by region (`Asia`, `Europe`, `Middle East`, `Americas`, `Oceania`) |
| 16 | `src/features/destinations/GlobalRouteMap.test.tsx` | UI Component | Interactive geographic hub markers and route highlight selection |
| 17 | `src/features/flight-search/FlightCompareDrawer.test.tsx` | UI Component | Side-by-side comparison of up to 3 flights and individual removal |
| 18 | `src/features/flight-search/FlightSearchUi.blackbox.test.tsx` | Black-Box UI | One-way/round-trip search, advanced filters, and result sorting |
| 19 | `src/features/immersive-3d/airbusGeometry.whitebox.test.ts` | White-Box 3D | Mathematical finite-vertex validation (zero `NaN`), valid normals, and B777 (`0.94`) span scale |
| 20 | `src/features/immersive-3d/sceneConfig.whitebox.test.ts` | White-Box 3D | Camera presets, Daylight vs. Golden Hour lighting, and cabin mapping |
| 21 | `src/features/journey/JourneyAndSeatUi.blackbox.test.tsx` | Black-Box UI | Journey overview card, cabin selection, and integrated fare estimation |
| 22 | `src/features/journey/RouteMapSvg.test.tsx` | SVG Component | Geodesic arc rendering across IATA pairs with valid coordinates |
| 23 | `src/features/passengers/OnboardPreferencesPanel.blackbox.test.tsx` | Black-Box UI | Dining (`mealPreference`) and ground privilege (`groundPrivilege`) selection |
| 24 | `src/features/passengers/passengers.schema.test.ts` | Zod Contract | 1–6 passenger manifest, mandatory document number, and past `birthDate` |
| 25 | `src/features/seat-selection/SeatDeckMap2D.test.tsx` | 2D A11y | Keyboard navigation, ARIA labels, and `AVAILABLE` / `HELD` / `BOOKED` states |
| 26 | `src/features/seat-selection/useSeatStream.resilience.test.ts` | SSE Resilience | Exponential backoff reconnection and live Query cache patching |
| 27 | `src/shared/components/BoundariesAndShell.blackbox.test.tsx` | Black-Box UI | `AppErrorBoundary`, `WebGLErrorBoundary`, `Navbar`, and `Footer` |
| 28 | `src/shared/components/ConfirmDialog.test.tsx` | Dialog A11y | Modal semantics, `Esc` dismiss, and destructive confirmation handling |
| 29 | `src/shared/hooks/useFocusTrap.test.tsx` | Hook A11y | `Tab`/`Shift+Tab` focus cycling inside modals and focus restoration on close |
| 30 | `src/shared/utils/calendarExport.test.ts` | RFC 5545 Unit | `.ics` file generation with `BEGIN:VCALENDAR`, UTC timestamps, and PNR |
| 31 | `src/shared/utils/formatters.test.ts` | Utils Unit | Flight duration formatting, localized dates, and cabin display codes |
| 32 | `src/shared/utils/utilsAndHooks.whitebox.test.tsx` | White-Box | `fare.ts`, `useRovingTabIndex`, `useWebGLSupport`, and cross-cutting helpers |

### 31.1 Playwright E2E Suite (`e2e/` & `playwright.config.ts`)
- **`e2e/booking-flow.spec.ts`:** End-to-end navigation from flight search through cabin exploration and booking steps.
- **`e2e/editorial-experience.spec.ts`:** Discovery across 16 global hubs, EN/PT-BR switching, and fleet showcase.
- **`e2e/distinguished-blackbox.spec.ts`:** Black-box verification of semantic landmarks (`main`, `footer`, `skip link`), zero runtime errors, and zero horizontal overflow across all 5 viewports (Desktop, Ultrawide, Mobile, and Foldables).

```ts
// playwright.config.ts — Deterministic startup without fragile sleeps
export default defineConfig({
  testDir: './e2e',
  timeout: 45_000,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: 'npm run preview -- --port 5173 --strictPort',
        url: 'http://localhost:5173',
        reuseExistingServer: !process.env.CI,
        timeout: 30_000,
      },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

---

## 32. Technical Appendix D — Edge Blueprint (Dockerfile, Full Nginx, WebP & Anti-Flash Flow)

### 32.1 Multi-Stage [`Dockerfile`](Dockerfile)
```dockerfile
# syntax=docker/dockerfile:1

FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM deps AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]

FROM deps AS builder
COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:1.27-alpine AS prod
COPY --chown=101:101 nginx.conf /etc/nginx/conf.d/default.conf
COPY --chown=101:101 --from=builder /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=15s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost:8080/ || exit 1
```

### 32.2 Full Hardened [`nginx.conf`](nginx.conf)
```nginx
server {
    listen 8080;
    server_name _;
    server_tokens off;

    root /usr/share/nginx/html;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/javascript application/json image/svg+xml;

    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable" always;
        add_header X-Content-Type-Options "nosniff" always;
    }

    location /images/opt/ {
        expires 30d;
        add_header Cache-Control "public, max-age=2592000" always;
        add_header X-Content-Type-Options "nosniff" always;
    }

    location /api/ {
        proxy_pass http://backend:8080;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header Connection "";
        proxy_buffering off;
        proxy_read_timeout 360s;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 32.3 Zero-Flash Boot & On-Demand Chunk Loading Flow
```mermaid
flowchart LR
    HTML["index.html (<head> Anti-Flash Script)"] -->|"1. Stamps data-theme pre-paint"| Entry["Main Chunk (84.83 KB gzip)"]
    Entry -->|"2. Renders Home + WebP (/images/opt/)"| LCP["First Paint / LCP (~572 ms, CLS 0)"]
    LCP -->|"3a. Route /aircraft or /seats"| ThreeChunk["Lazy Chunk: three (Procedural A380/B777)"]
    LCP -->|"3b. Click Export PDF"| PdfChunk["Dynamic Import: On-Demand jspdf"]
```

---

## 33. Technical Appendix E — HTTP Client Tracing, Composable Timeout & Anti-Flash Boot

### 33.1 Pre-Hydration Anti-Flash Theme Script ([`index.html`](index.html))
Executed synchronously inside `<head>` before any ES module or stylesheet paints, eliminating light/dark flash (FOUC) and setting native browser scrollbars/form controls via `color-scheme`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="color-scheme" content="light dark" />
<script>
  (function () {
    try {
      var pref = localStorage.getItem('skybook_theme');
      var dark =
        pref === 'dark' ||
        ((!pref || pref === 'system') &&
          window.matchMedia &&
          window.matchMedia('(prefers-color-scheme: dark)').matches);
      var mode = dark ? 'dark' : 'light';
      document.documentElement.dataset.theme = mode;
      document.documentElement.style.colorScheme = mode;
    } catch (e) {}
  })();
</script>
```

### 33.2 W3C `traceparent` & Leak-Free Composable AbortController ([`src/core/api/httpClient.ts`](src/core/api/httpClient.ts))
Every outgoing REST call automatically generates a W3C Trace Context header and merges TanStack Query's external cancellation signal with a hard 15-second timeout, clearing timers and event listeners deterministically on settlement:

```ts
const DEFAULT_TIMEOUT_MS = 15_000;

function buildTraceparent(): string {
  return `00-${randomHex(16)}-${randomHex(8)}-01`;
}

function composeAbortController(
  externalSignal?: AbortSignal,
  timeoutMs = DEFAULT_TIMEOUT_MS
): { controller: AbortController; cleanup: () => void; didTimeout: () => boolean } {
  const controller = new AbortController();
  let timedOut = false;

  const timer = globalThis.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  return {
    controller,
    didTimeout: () => timedOut,
    cleanup: () => {
      globalThis.clearTimeout(timer);
      externalSignal?.removeEventListener('abort', onExternalAbort);
    },
  };
}
```

### 33.3 Error Classification Contract (`ApiClientError`)
| HTTP / Network Condition | `ApiClientError.code` | Client Behavior |
|---|---|---|
| Timeout (> 15s) | `REQUEST_TIMEOUT` | Surfaces retryable timeout message without hanging UI |
| Offline / DNS failure | `NETWORK_ERROR` | Activates preview fallback on discovery/search/cabin pages |
| `401 Unauthorized` | `UNAUTHORIZED` | Clears `authStore` session & redirects via `RequireAuth` preserving `from` |
| `400` / `422` Validation | `VALIDATION_ERROR` | Maps `fieldErrors` directly onto React Hook Form controls |
| `409 Conflict` | `CONFLICT` | Refreshes live seat map & notifies traveler via accessible toast |
| `429 Too Many Requests` | `RATE_LIMITED` | Displays cooldown feedback aligned with backend `Retry-After` |

---

## 34. Technical Appendix F — Design System Tokens (`tokens.ts`) & Headless WebP Media Pipeline

### 34.1 Exact Design System Scale ([`src/shared/theme/tokens.ts`](src/shared/theme/tokens.ts))
| Scale Group | Exact Token Values | Architectural Usage |
|---|---|---|
| **Display Font** | `'Fraunces', Georgia, serif` | Editorial hero narratives, city headlines, section titles |
| **Body Font** | `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif` | Forms, search filters, cards, buttons, body prose |
| **Monospace Font** | `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` | IATA codes, timestamps, seat labels, PNR & `SKYBOOK-V2` hashes |
| **Core Light Palette** | `paper: #FAF8F4`, `sand: #F1ECE3`, `navyDeep: #0E1B2A`, `inkPrimary: #101B29` | Warm architectural paper surfaces with WCAG AA contrast |
| **Radii Scale** | `xs: 4px`, `sm: 6px`, `md: 10px`, `lg: 16px`, `pill: 9999px` | Consistent geometry across badges, cards, inputs, drawers |
| **Spacing & Container** | `sectionY: clamp(4rem, 7vw, 6.5rem)`, `containerMax: 1320px` | Fluid vertical rhythm from 344px foldables to 2560px ultrawide |
| **Z-Index Layers** | `base: 1`, `sticky: 40`, `overlay: 90`, `drawer: 120`, `modal: 200`, `toast: 300` | Zero stacking-context collisions across nav, drawers, modals, and toasts |
| **Motion Curves** | `fast: 140ms`, `base: 220ms`, `editorial: 650ms`, `easeOut: cubic-bezier(0.22, 1, 0.36, 1)` | Calm, unhurried transitions honoring `prefers-reduced-motion` |

### 34.2 Headless Chromium WebP Pipeline ([`scripts/optimize-images.mjs`](scripts/optimize-images.mjs))
Instead of pulling heavy native C++ binary dependencies (such as `sharp` or `libvips`) into cross-platform Windows/Linux installs, Skybook converts all editorial photography into responsive `640w` (quality `0.78`) and `1280w` (quality `0.82`) WebP variants using headless Chromium's native `<canvas>` encoder:

```mermaid
flowchart LR
    Src["public/images/*.jpg (Editorial Originals)"] -->|"npm run optimize:images"| Chrome["Headless Chromium Canvas (High-Quality Smoothing)"]
    Chrome -->|"quality 0.78"| W640["public/images/opt/*-640.webp (Mobile & Foldables)"]
    Chrome -->|"quality 0.82"| W1280["public/images/opt/*-1280.webp (Desktop & Ultrawide: 3.85 MB total)"]
    W1280 -->|"npm run check:arch"| Budget["Budget Gate <= 5.5 MB (PASS)"]
```

### 34.3 Responsive Breakpoint & Viewport Strategy (2026 Hardware)
| Breakpoint / Viewport Class | Layout Adaptation Strategy | Verified Playwright Target |
|---|---|---|
| **Foldable Cover (`<= 360px`)** | Compact padding, single-column grids, wrapped pills, safe-area `viewport-fit=cover` | `344 × 882` (**0px overflow**) |
| **Standard Mobile (`361px–640px`)** | Stacked search form, mobile drawer navigation, touch-sized 2D seat controls | `390 × 844` (**0px overflow**) |
| **Foldable Inner / Tablet (`641px–1024px`)** | 2-column destination cards, adaptive split cabin inspector, compact top bar | `717 × 512` (**0px overflow**) |
| **Desktop (`1025px–1920px`)** | Full-bleed Hero, 1320px editorial container, side-by-side 3D stage & inspector | `1440 × 900` (**0px overflow**) |
| **Ultrawide (`> 1920px`)** | Centered `1320px` reading grid with full-bleed atmospheric Hero & balanced whitespace | `2560 × 1080` (**0px overflow**) |

---

## 35. Technical Appendix G — Architectural Budget Enforcement Logic ([`scripts/check-budgets.mjs`](scripts/check-budgets.mjs))

Below is the exact static + artifact inspection pipeline executed on every local check and CI build:

```js
const MAX_LINES_PER_FILE = 500;
const MAX_ENTRY_GZIP_KB = 120;
const MAX_1280W_TOTAL_MB = 5.5;

// 1. Walk all .ts / .tsx files under src/
//    - Reject any file >= 500 lines
//    - Reject any explicit type escape: /(\bas\s+any\b|:\s*any\b)/
// 2. Gzip dist/assets/index-*.js in-memory with node:zlib
//    - Reject if entryGzipKb > 120 KB (current verified: 84.83 KB)
// 3. Sum all public/images/opt/*-1280.webp sizes
//    - Reject if webp1280Mb > 5.5 MB (current verified: 3.85 MB)
```

### Why Automated Frontend Governance Complements Backend ArchUnit
Just as the Skybook Backend enforces 14 hexagonal rules through **ArchUnit**, the Skybook Frontend enforces structural discipline mechanically via `check-budgets.mjs` + TypeScript `strict: true` + `catalogAndI18n.contract.test.ts`:
1. **No God Components:** Forces decomposition into cohesive hooks, helpers, and `*.styles.ts` modules before files ever approach 500 lines.
2. **Zero Silent Type Erosion:** Blocks `as any` / `: any` shortcuts from creeping into API DTOs or 3D scene utilities.
3. **Zero Silent Bundle Bloat:** Immediately catches accidental eager imports of `three` or `jspdf` into the main entry chunk.
4. **Zero Broken Translations:** Guarantees 100% recursive EN / PT-BR key and placeholder parity across every release.

---

## 36. Technical Appendix H — Production Deployment & Operations Checklist

| Verification Item | Command / Artifact | Verified Status |
|---|---|---|
| **TypeScript Strict Compilation** | `npm run typecheck` (`tsc --noEmit`) | **PASS (0 errors)** |
| **Production Bundle & Chunk Split** | `npm run build` (`2,593` modules, `three` & `pdf` split) | **PASS** |
| **Architecture & Media Budgets** | `npm run check:arch` (`142` files, `0 >= 500L`, `0 any`, `84.83 KB` gzip, `3.85 MB` WebP) | **PASS** |
| **Unit, Contract, White-Box & Black-Box Suite** | `npm test` (`32/32` suites, `69/69` tests) | **PASS** |
| **Multi-Viewport & Foldable E2E** | `npm run test:e2e` (`1440`, `2560`, `390`, `344`, `717`, `0px` overflow, `CLS 0`) | **PASS** |
| **Hardened Nginx Edge Container** | `Dockerfile` + `nginx.conf` (4 security headers + SSE proxy + `HEALTHCHECK`) | **VERIFIED** |
| **Security & Dependency Scan** | GitHub Actions CI + Trivy filesystem scan | **CONFIGURED** |

---

## 37. Technical Appendix I — Client Booking State Machine & CI/CD Quality Pipeline

### 37.1 Client Seat-Hold & Checkout State Machine
```mermaid
stateDiagram-v2
    [*] --> Browsing : Explore 16 Hubs / Search Flights
    Browsing --> InspectingCabin : Open 3D Cutaway or 2D Accessible Deck
    InspectingCabin --> SeatsHeld : POST /seats/hold (SSE Live + 10m Countdown)
    SeatsHeld --> InspectingCabin : Release Seats or Hold Expired
    SeatsHeld --> FillingManifest : RequireAuth + Zod 1..6 Passengers + Onboard Rituals
    FillingManifest --> AwaitingPayment : POST /reservations (Authoritative Server Fare)
    AwaitingPayment --> Confirmed : POST /payments (Idempotency-Key -> SUCCEEDED)
    AwaitingPayment --> AwaitingPayment : Payment Declined (Hold Preserved for Retry)
    Confirmed --> WalletReady : Boarding Passes SKYBOOK-V2 + .ics + Lazy jsPDF
```

### 37.2 Automated Frontend CI/CD Gate (`.github/workflows/ci.yml`)
```mermaid
flowchart LR
    PR["Push / PR"] --> TSC["npm run typecheck (0 errors)"]
    TSC --> VIT["npm test (32 suites / 69 tests)"]
    VIT --> BLD["npm run build (2,593 modules)"]
    BLD --> ARCH["npm run check:arch (0 >=500L, 0 any, 84.83 KB gzip)"]
    ARCH --> PW["npm run test:e2e (Playwright webServer, 5 viewports)"]
    PW --> TRIVY["Trivy Security Scan"]
```

### 37.3 Localization & Catalog Integrity Guarantees
- Every single one of the **16 global hubs** is backed by structured bilingual metadata, optimized responsive WebP imagery (`640w` & `1280w`), interactive coordinates on `GlobalRouteMap`, and direct flight-search prefill links.
- Both `Hero` editorial narratives and destination guides resolve dynamically through `useLocalizedCatalog.ts` without page reloads, verified recursively in `catalogAndI18n.contract.test.ts`.

---

<a name="-português"></a>
# 🇧🇷 Português

## Resumo Executivo de Engenharia

| Área | Implementação no Skybook Frontend |
|---|---|
| **Arquitetura de Frontend** | SPA **React 19.1** orientada a domínio (`app`, `core`, `features`, `shared`) com *code-splitting* por rota (`React.lazy` + `Suspense`) e **TypeScript 5.8 Strict (`0` escapes `any`)** |
| **Motor de Aviação 3D** | Geometria 100% procedural em **Three.js 0.175 + React Three Fiber 9 + Drei 10** para **Airbus A380-800 Prestige** (`66` assentos) e **Boeing 777-300ER Sovereign** (`76` assentos), incluindo **Vista da Janela** tripla (`Frente / Sobre a Asa / Traseira`), persiana + vidro escurecido, telemetria e céus **Luz do Dia / Pôr do Sol / Voo Noturno** |
| **Acessibilidade (WCAG 2.1 AA)** | Mapa de deck 2D operável por teclado (`SeatDeckMap2D`), `useRovingTabIndex`, `useFocusTrap`, *skip link*, landmarks semânticos (`main`/`footer`/`nav`), *live regions*, `prefers-reduced-motion` e fallback automático via `WebGLErrorBoundary` |
| **Catálogo Editorial Global** | **20 hubs internacionais** (`HND`, `CDG`, `DXB`, `LHR`, `JFK`, `LAX`, `GRU`, `SIN`, `FCO`, `ZRH`, `SYD`, `LIS`, `DOH`, `RUH`, `AKL`, `OOL`, `PVG`, `ICN`, `KRK`, `SVO`), zero fotos repetidas e fotografia WebP otimizada |
| **Internacionalização (i18n)** | Paridade recursiva de **100% entre EN e PT-BR** (todas as chaves aninhadas, placeholders `{city}`/`{count}`/`{max}`, slides do Hero e overlay de catálogo em `useLocalizedCatalog.ts`) verificada em CI |
| **Estado Remoto & Cliente** | **TanStack Query 5.71** para cache assíncrono + stores **Zustand 5.0** enxutas (`auth`, `booking`, `currency`, `theme`, `toast`, `locale`) + **React Hook Form 7.55 & Zod 3.24** |
| **Tempo Real & Funil Demo** | Stream **SSE** de assentos (`useSeatStream`) + **funil interativo ponta a ponta offline** (`demoBookingService`: assentos -> manifesto -> checkout sandbox -> cartão `SKYBOOK-V2`) quando a API `:8080` estiver offline |
| **Cliente HTTP & Tracing** | [`httpClient.ts`](src/core/api/httpClient.ts) com injeção **W3C `traceparent`**, composição de `AbortSignal` + timeout rígido de **15s**, limpeza de sessão em `401` e `ApiClientError` tipado |
| **Multi-Moeda & Utilidades** | Conversão `USD`, `BRL`, `EUR`, verificador criptográfico **`SKYBOOK-V2` HMAC-SHA256** (`BoardingPassVerifier`), exportação `.ics` de calendário e **exportação PDF sob demanda com `jsPDF` lazy-loaded** |
| **Design System & Anti-Flash** | `styled-components 6.1` com tokens `Fraunces` / `Plus Jakarta Sans` / `JetBrains Mono`, logotipo vetorial `SkybookLogo`, temas Claro / Escuro / Sistema e script pré-hidratação em [`index.html`](index.html) |
| **Telemetria Web Vitals** | Coleta de **LCP, CLS e INP** via [`webVitals.ts`](src/core/telemetry/webVitals.ts) e otimização responsiva WebP via `scripts/optimize-images.mjs` |
| **Responsividade & Dobráveis 2026** | Auditado via Playwright em **5 viewports** — Desktop (`1440×900`), Ultrawide (`2560×1080`), Mobile (`390×844`), Dobrável Fechado (`344×882`) e Dobrável Aberto (`717×512`) — com **0px de overflow horizontal** e **CLS 0** |
| **Gate Arquitetural (`check:arch`)** | [`scripts/check-budgets.mjs`](scripts/check-budgets.mjs): **`154` arquivos em `src/` · `0` arquivos &ge; 500 linhas · `0` escapes `any` · `98.67 KB` chunk principal gzip (limite `120 KB`) · `5.31 MB` WebP otimizado (limite `5.5 MB`)** |
| **Testes Automatizados** | **33 / 33 suítes Vitest aprovadas (`74 / 74` testes, `0` falhas)** · `tsc --noEmit` (`0` erros) · `vite build` (`2.604` módulos) · **Playwright E2E** determinístico com `webServer` em 5 viewports (`0` erros de runtime) |
| **Edge Container & Segurança** | Multi-stage `node:22-alpine` &rarr; `nginxinc/nginx-unprivileged:1.27-alpine` não-root (`:8080`) com cache imutável `/assets/`, proxy reverso SSE em `/api/`, `server_tokens off` e **4 headers defensivos** (`nosniff`, `DENY`, `Referrer-Policy`, `Permissions-Policy`) |

---

## Índice Geral de Conteúdos

<details open>
<summary><b>Clique para expandir / recolher o índice completo (37 seções)</b></summary>

### Parte I: Visão, Catálogo, Arquitetura e Domínio no Cliente
- [1. Visão Geral](#1-visão-geral)
- [2. Capacidades Centrais e Matriz dos 16 Hubs Globais](#2-capacidades-centrais-e-matriz-dos-16-hubs-globais)
- [3. Arquitetura de Sistema, Estado e Tempo Real](#3-arquitetura-de-sistema-estado-e-tempo-real)
- [4. Arquitetura Modular Orientada a Features e Isolamento de Estilos](#4-arquitetura-modular-orientada-a-features-e-isolamento-de-estilos)
- [5. Modelo de Domínio e Estado no Cliente](#5-modelo-de-domínio-e-estado-no-cliente)
- [6. Invariantes de Negócio, Schemas Zod e Fórmula de Estimativa Tarifária](#6-invariantes-de-negócio-schemas-zod-e-fórmula-de-estimativa-tarifária)
- [7. Motor Bilíngue (i18n) com Paridade Recursiva 100% EN / PT-BR](#7-motor-bilíngue-i18n-com-paridade-recursiva-100-en--pt-br)

### Parte II: Persistência, Rede, Tempo Real, Motor 3D e Acessibilidade
- [8. Persistência Local e Arquitetura Anti-Flash](#8-persistência-local-e-arquitetura-anti-flash)
- [9. Cliente HTTP, Propagação W3C traceparent e Timeout Componível](#9-cliente-http-propagação-w3c-traceparent-e-timeout-componível)
- [10. Sincronização SSE em Tempo Real e Modo Preview Offline](#10-sincronização-sse-em-tempo-real-e-modo-preview-offline)
- [11. Motor de Aviação 3D Procedural (A380-800 & B777-300ER)](#11-motor-de-aviação-3d-procedural-a380-800--b777-300er)
- [12. Resiliência WebGL e Mapa de Deck 2D Acessível](#12-resiliência-webgl-e-mapa-de-deck-2d-acessível)
- [13. Design System, WCAG 2.1 AA e Responsividade Dobráveis 2026](#13-design-system-wcag-21-aa-e-responsividade-dobráveis-2026)
- [14. Carteira Digital, Verificador HMAC SKYBOOK-V2, Calendário .ics e PDF Lazy](#14-carteira-digital-verificador-hmac-skybook-v2-calendário-ics-e-pdf-lazy)

### Parte III: Resiliência, Rotas, Performance e Estrutura
- [15. Matriz de Cenários de Falha e Resiliência no Cliente](#15-matriz-de-cenários-de-falha-e-resiliência-no-cliente)
- [16. Jornada Ponta a Ponta do Viajante (Frontend <-> Backend)](#16-jornada-ponta-a-ponta-do-viajante-frontend---backend)
- [17. Inventário Completo de Rotas e Telas (Code-Splitting)](#17-inventário-completo-de-rotas-e-telas-code-splitting)
- [18. Telemetria Core Web Vitals e Engenharia de Performance](#18-telemetria-core-web-vitals-e-engenharia-de-performance)
- [19. Estrutura do Repositório](#19-estrutura-do-repositório)
- [20. Pilha Tecnológica Completa](#20-pilha-tecnológica-completa)

### Parte IV: Testes, Orçamentos, Edge Nginx, Execução e Governança
- [21. Estratégia de Testes Automatizados (Vitest & Playwright)](#21-estratégia-de-testes-automatizados-vitest--playwright)
- [22. Gate de Orçamentos Arquiteturais (check-budgets.mjs)](#22-gate-de-orçamentos-arquiteturais-check-budgetsmjs)
- [23. Containerização Edge e Hardening Nginx](#23-containerização-edge-e-hardening-nginx)
- [24. Pipeline CI/CD e Playwright webServer Determinístico](#24-pipeline-cicd-e-playwright-webserver-determinístico)
- [25. Instruções de Execução, Scripts e Variáveis de Ambiente](#25-instruções-de-execução-scripts-e-variáveis-de-ambiente)
- [26. Decisões Arquiteturais e Escopo Deliberado (Anti-Overengineering)](#26-decisões-arquiteturais-e-escopo-deliberado-anti-overengineering)
- [27. Revisão Técnica e Quality Gate (Distinguished Audit v5)](#27-revisão-técnica-e-quality-gate-distinguished-audit-v5)
- [28. Roadmap e Autor](#28-roadmap-e-autor)
- [29. Apêndice Técnico A — Especificação 3D Procedural, Tokens de Tema e Matriz de Acessibilidade](#29-apêndice-técnico-a--especificação-3d-procedural-tokens-de-tema-e-matriz-de-acessibilidade)
- [30. Apêndice Técnico B — Superfície de Clientes API, Catálogo Vitest e Configs de Produção](#30-apêndice-técnico-b--superfície-de-clientes-api-catálogo-vitest-e-configs-de-produção)
- [31. Apêndice Técnico C — Inventário Integral das 32 Suítes Vitest e 3 Specs Playwright](#31-apêndice-técnico-c--inventário-integral-das-32-suítes-vitest-e-3-specs-playwright)
- [32. Apêndice Técnico D — Blueprint Edge (Dockerfile, Nginx Completo, WebP & Fluxo Anti-Flash)](#32-apêndice-técnico-d--blueprint-edge-dockerfile-nginx-completo-webp--fluxo-anti-flash)
- [33. Apêndice Técnico E — Tracing no Cliente HTTP, Timeout Componível e Boot Anti-Flash](#33-apêndice-técnico-e--tracing-no-cliente-http-timeout-componível-e-boot-anti-flash)
- [34. Apêndice Técnico F — Tokens do Design System (tokens.ts) e Pipeline WebP Headless](#34-apêndice-técnico-f--tokens-do-design-system-tokensts-e-pipeline-webp-headless)
- [35. Apêndice Técnico G — Lógica do Gate de Orçamentos (check-budgets.mjs)](#35-apêndice-técnico-g--lógica-do-gate-de-orçamentos-check-budgetsmjs)
- [36. Apêndice Técnico H — Checklist de Produção e Operação](#36-apêndice-técnico-h--checklist-de-produção-e-operação)
- [37. Apêndice Técnico I — Máquina de Estados do Fluxo de Reserva e Pipeline CI/CD](#37-apêndice-técnico-i--máquina-de-estados-do-fluxo-de-reserva-e-pipeline-cicd)

</details>

---

## 1. Visão Geral

O **Skybook Frontend** (*Beyond the Destination*) foi concebido para romper com o padrão de portais aéreos superlotados de formulários densos e ruído visual. Ele une **descoberta editorial de destinos globais**, **comparação inteligente de itinerários**, **inspeção interativa 3D/2D de aeronaves widebody** e **fluxos transacionais reais** em uma Single Page Application rápida, bilíngue e acessível.

Os pilares de engenharia que sustentam cada decisão do frontend:
- **Zero Compromisso entre Estética 3D e Performance:** As aeronaves **Airbus A380-800 Prestige** e **Boeing 777-300ER Sovereign** são sintetizadas proceduralmente em código Three.js dentro de um chunk `three` isolado e lazy-loaded — mantendo o bundle inicial em apenas **`84.83 KB` gzip** sem carregar arquivos `.glb` de dezenas de megabytes.
- **Acessibilidade como Cidadão de Primeira Classe (WCAG 2.1 AA):** Nenhum viajante fica preso se não puder usar mouse ou WebGL. O deck 2D (`SeatDeckMap2D`) oferece navegação integral por teclado (`useRovingTabIndex`), modais aplicam *focus trap* (`useFocusTrap`) e qualquer erro WebGL ativa fallback automático sem interromper a reserva.
- **Disciplina de Arquitetura Auditada por Script (`check:arch`):** Limite rígido de `< 500` linhas por arquivo TypeScript/TSX, **0 escapes `any`**, orçamento de bundle (`<= 120 KB` gzip) e orçamento de mídia WebP (`<= 5.5 MB`) verificados continuamente em CI.

---

## 2. Capacidades Centrais e Matriz dos 20 Hubs Globais

### Pilares Funcionais do Produto
1. **Home Editorial Full-Viewport (`/`):** Carrossel hero com narrativas exclusivas por destino, barra de busca integrada, vitrine regional, coleções temáticas (*Architecture*, *Culinary*, *Horizons*), comparativo da frota e seção *Beyond the Flight*.
2. **Descoberta de Destinos (`/destinations` & `/destinations/:code`):** Filtro por 5 macrorregiões, mapa de rotas interativo (`GlobalRouteMap`) cobrindo **20 hubs**, coordenadas geográficas, arquitetura local, marcos culturais, fotografia editorial exclusiva sem repetições e CTA direto para voos.
3. **Busca & Comparador de Voos (`/flights`):** Pesquisa ida ou ida-e-volta, filtros avançados (`airline`, `maxPrice`, `maxStops`, ordenação), conversão instantânea `USD` / `BRL` / `EUR` e `FlightCompareDrawer` para comparar até 3 voos lado a lado.
4. **Explorador 3D/2D de Cabines (`/aircraft` & `/flights/:flightId/seats`):** Cutaway longitudinal interativo para **A380-800** (`66` assentos) e **B777-300ER** (`76` assentos) com **Luz do Dia / Pôr do Sol / Voo Noturno**, **Vista da Janela** tripla (`Frente / Sobre a Asa / Traseira` + persiana, vidro escurecido e telemetria), tela cheia (`Esc` fecha), mapa 2D acessível com atalho direto para a janela e SSE ao vivo.
5. **Manifesto, Rituais de Bordo & Checkout (`/flights/:flightId/passengers` & `/checkout/:reservationId`):** Validação Zod (1–6 passageiros), `OnboardPreferencesPanel`, mapa geodésico SVG (`RouteMapSvg`) e checkout sandbox idempotente (integrado ao backend `:8080` ou ao **modo demo offline** ponta a ponta).
6. **Carteira de Cartões, Auth & Perfil (`/boarding-passes`, `/auth/*` & `/profile`):** QR Code `SKYBOOK-V2`, verificador criptográfico HMAC-SHA256, exportação `.ics`, PDF sob demanda (`import('jspdf')`), `TravelTimeline`, passe holográfico 3D em Login/Cadastro e cancelamento protegido por `ConfirmDialog`.

### Matriz Completa dos 20 Hubs Globais Catalogados
| Código IATA | Cidade / Hub | Região | Foco Editorial no Catálogo |
|:---:|---|---|---|
| **`HND`** | Tóquio (Haneda) | Ásia | Arquitetura minimalista, precisão gastronômica e santuários urbanos |
| **`SIN`** | Singapura (Changi) | Ásia | Arquitetura biofílica, Jewel Vortex e hub transoceânico |
| **`PVG`** | Xangai (Pudong) | Ásia | Skyline futurista de Pudong, Bund histórico e alta gastronomia contemporânea |
| **`ICN`** | Seul (Incheon) | Ásia | Palácios Joseon, ateliês em Bukchon e gastronomia noturna vibrante |
| **`CDG`** | Paris (Charles de Gaulle) | Europa | Alta gastronomia, Louvre e boulevares parisienses |
| **`LHR`** | Londres (Heathrow) | Europa | Tradição britânica contemporânea, Westminster e hotelaria clássica |
| **`FCO`** | Roma (Fiumicino) | Europa | Patrimônio arquitetônico milenar e culinária mediterrânea |
| **`ZRH`** | Zurique | Europa | Design alpino, pontualidade suíça e paisagens lacustres |
| **`LIS`** | Lisboa (Humberto Delgado) | Europa | Luz atlântica, falésias da Praia da Ursa e gastronomia costeira |
| **`KRK`** | Cracóvia | Europa | Castelo de Wawel, praça gótica medieval e cultura da Europa Central |
| **`SVO`** | Moscou (Sheremetyevo) | Europa | Marcos monumentais do Kremlin e Teatro Bolshoi |
| **`DXB`** | Dubai | Oriente Médio | Engenharia futurista no deserto e hospitalidade ultra-luxo |
| **`DOH`** | Doha (Hamad) | Oriente Médio | Museus contemporâneos à beira do Golfo e arquitetura islâmica moderna |
| **`RUH`** | Riade (King Khalid) | Oriente Médio | Oásis modernos, patrimônio Diriyah e skyline em expansão |
| **`JFK`** | Nova Iorque | Américas | Metrópole cultural, skyline icônico e cena gastronômica global |
| **`LAX`** | Los Angeles | Américas | Costa do Pacífico, arquitetura modernista e cinema |
| **`GRU`** | São Paulo (Guarulhos) | Américas | Polo criativo sul-americano, gastronomia autoral e arquitetura brutalista |
| **`SYD`** | Sydney | Oceania | Baía icônica, ópera escultórica e estilo de vida costeiro |
| **`AKL`** | Auckland | Oceania | Cidade das velas, paisagens vulcânicas e cultura Maori |
| **`OOL`** | Gold Coast | Oceania | Litoral subtropical dourado, surfe e reservas naturais |

---

## 3. Arquitetura de Sistema, Estado e Tempo Real

```mermaid
flowchart TD
    subgraph Shell ["App Shell, Roteamento & Fronteiras de Resiliência"]
        Router["React Router 7 (12 Rotas Lazy + NotFound)"]
        ErrB["AppErrorBoundary + ToastViewport"]
        Theme["ThemeProvider (Tokens Claro / Escuro / Sistema)"]
    end

    subgraph State ["Gerenciamento de Estado & Validação"]
        Query["TanStack Query 5.71 (Cache Remoto & Invalidação)"]
        Stores["Zustand 5.0 (auth, booking, currency, theme, toast, locale)"]
        Forms["React Hook Form 7.55 + Schemas Zod 3.24"]
    end

    subgraph Transport ["Camada de Rede, Tracing & Stream SSE"]
        Http["httpClient.ts (W3C traceparent, Timeout 15s, AbortSignal, ApiClientError)"]
        Sse["useSeatStream.ts (EventSource + Backoff Exponencial)"]
        Preview["Preview Fallback Catalog (Operação Graciosa sem Backend)"]
    end

    subgraph Visual ["Motor 3D Procedural, 2D Acessível & Exportadores"]
        Stage3D["SkybookStage3D (Lazy R3F + airbusGeometry.ts)"]
        WebGLB["WebGLErrorBoundary -> SeatDeckMap2D (Teclado WCAG 2.1 AA)"]
        Pdf["exportBoardingPassPdf.ts (Import Dinâmico Sob Demanda jsPDF)"]
        Ics["calendarExport.ts (.ics) + BoardingPassVerifier (HMAC-SHA256)"]
    end

    Router -->|"1. Mount"| ErrB --> Theme
    Theme -->|"2a. Server Data"| Query
    Theme -->|"2b. UI State"| Stores
    Theme -->|"2c. Validation"| Forms
    Query -->|"3a. REST + Bearer"| Http
    Http -.->|"3b. Backend Offline"| Preview
    Sse -->|"4. Patch Live Seats"| Query
    Stage3D -->|"5. Fallback Seguro"| WebGLB
    Theme -->|"6. Clique Explícito"| Pdf
    Theme -->|"7. Calendário / QR"| Ics
```

---

## 4. Arquitetura Modular Orientada a Features e Isolamento de Estilos

A base segue uma divisão rigorosa em 4 camadas (`app/`, `core/`, `features/`, `shared/`), impedindo acoplamento cruzado entre páginas e garantindo arquivos enxutos e fáceis de auditar:

```text
src/
├── app/            # App.tsx (QueryClientProvider, ThemeProvider, AppErrorBoundary) + routes.tsx
├── core/
│   ├── api/        # httpClient.ts + clientes REST tipados por domínio
│   ├── catalog/    # 16 hubs, coleções, especificações A380/B777, helpers de imagem WebP
│   ├── i18n/       # translations.en.ts, translations.pt.ts, heroSlides, useLocalizedCatalog, localeStore
│   ├── store/      # authStore, bookingStore, currencyStore, themeStore, toastStore
│   ├── telemetry/  # webVitals.ts (LCP, CLS, INP)
│   └── types/      # DTOs TypeScript Strict alinhados à API Spring Boot
├── features/       # 13 domínios verticais autocontidos (com *.styles.ts e testes co-localizados)
└── shared/         # Componentes base (Navbar, Footer, Primitives, ConfirmDialog, Stepper, Boundaries),
                    # Hooks acessíveis (useFocusTrap, useRovingTabIndex, useWebGLSupport), Theme e Utils
```

> [!NOTE]
> **Regra Estrita de Isolamento de Estilos e Tamanho:** Componentes ricos de interface extraem seus blocos `styled-components` para arquivos dedicados `*.styles.ts` e lógica reutilizável para hooks/utilitários puros. Isso mantém **100% dos 142 arquivos abaixo de 500 linhas** (`0` arquivos oversized no gate `check:arch`).

---

## 5. Modelo de Domínio e Estado no Cliente

```mermaid
classDiagram
    class AuthStore {
        +String token
        +UserProfile user
        +Boolean isAuthenticated
        +setSession(token, user)
        +clearSession()
    }

    class BookingStore {
        +String flightId
        +String[] selectedSeats
        +String holdExpiresAt
        +String mealPreference
        +String groundPrivilege
        +toggleSeat(seatNumber)
        +setPreferences(meal, ground)
        +reset()
    }

    class CurrencyStore {
        +CurrencyCode currency
        +Record rates
        +setCurrency(code)
        +setRates(rates)
        +formatPrice(usdAmount) String
    }

    class LocaleStore {
        +Locale locale
        +setLocale(locale)
        +toggleLocale()
    }

    class Flight {
        +String id
        +String flightNumber
        +String originCode
        +String destinationCode
        +Number basePrice
        +String aircraftModel
        +Number stops
    }

    class Seat {
        +String seatNumber
        +CabinClass cabinClass
        +SeatStatus status
        +Boolean heldByCurrentUser
        +Number extraPrice
    }

    class BoardingPass {
        +String id
        +String bookingCode
        +String passengerName
        +String seatNumber
        +String boardingGroup
        +String qrPayload
    }

    AuthStore --> BookingStore : protege checkout
    BookingStore --> Flight : referencia voo
    Flight "1" --> "many" Seat : deck 3D / 2D
    BookingStore --> BoardingPass : emite pós-pagamento
    CurrencyStore --> Flight : formata tarifas
    LocaleStore --> Flight : localiza rótulos
```

---

## 6. Invariantes de Negócio, Schemas Zod e Fórmula de Estimativa Tarifária

1. **Schemas de Autenticação (`src/features/auth/auth.schema.ts`):**
   - Exige e-mail bem formado, senha com comprimento mínimo seguro e validação síncrona imediata antes de acionar a rede.
2. **Schema de Manifesto de Passageiros (`src/features/passengers/passengers.schema.ts`):**
   - Impõe **1 a 6 passageiros** correspondendo aos assentos em hold, nome completo obrigatório, nacionalidade, documento obrigatório e `birthDate` estritamente anterior à data atual.
3. **Estimativa Tarifária Espelhada do Domínio (`src/shared/utils/fare.ts`):**
   - Aplica os mesmos multiplicadores do backend antes da criação da reserva para transparência imediata no inspetor de assento:

$$\text{Estimativa}_{\text{moeda}} = \left(\sum_{i=1}^{n} \left(P_{\text{base}} \cdot M(\text{cabin}_i) + E_i\right)\right) \cdot R_{\text{USD}\to\text{moeda}}$$

Onde $M(\text{ECONOMY}) = 1.00$, $M(\text{PREMIUM\_ECONOMY}) = 1.45$, $M(\text{BUSINESS}) = 2.60$ e $M(\text{FIRST}) = 4.50$. O total final autoritativo é sempre confirmado pelo backend na criação da reserva.

---

## 7. Motor Bilíngue (i18n) com Paridade Recursiva 100% EN / PT-BR

O Skybook oferece alternância instantânea entre **Inglês (`en`)** e **Português do Brasil (`pt-BR`)** sem recarregar a página, cobrindo interface, validações, slides editoriais do Hero e descrições de destinos:

- **Dicionários Tipados:** `translations.en.ts` e `translations.pt.ts` compartilham a mesma estrutura de contrato TypeScript.
- **Localização de Catálogo & Hero:** `heroSlides.ts` e `useLocalizedCatalog.ts` entregam narrativas únicas para cada destino no idioma selecionado.
- **Blindagem contra Deriva de Tradução (`catalogAndI18n.contract.test.ts`):** Um teste recursivo percorre todos os nós folha de `en` e `pt` e valida:
  1. Igualdade exata do conjunto de chaves em profundidade arbitrária.
  2. Igualdade exata de todos os placeholders interpolados (`{city}`, `{count}`, `{max}`, etc.) em ambos os idiomas.
  3. Ausência de strings vazias ou referências quebradas nos 16 destinos do catálogo.

---

## 8. Persistência Local e Arquitetura Anti-Flash

### Chaves de Armazenamento Local (`localStorage`)
| Chave | Store Responsável | Propósito |
|---|---|---|
| `skybook_theme` | `themeStore` | Modo de tema (`light`, `dark`, `system`) |
| `skybook_locale` | `localeStore` | Idioma ativo (`en` ou `pt-BR`) |
| `skybook_currency` | `currencyStore` | Moeda de exibição (`USD`, `BRL`, `EUR`) |
| Sessão Auth / Reserva | `authStore` / `bookingStore` | Retomada segura de sessão e progresso do fluxo |

### Prevenção de Flash de Tema (FOUC) em [`index.html`](index.html)
Antes do carregamento do bundle JavaScript do React, um script síncrono enxuto dentro de `<head>` lê `skybook_theme` (ou `window.matchMedia('(prefers-color-scheme: dark)')`) e aplica `data-theme` imediatamente no elemento raiz `<html>`. Dessa forma, usuários em modo escuro nunca sofrem um clarão branco ao abrir ou recarregar a aplicação.

---

## 9. Cliente HTTP, Propagação W3C traceparent e Timeout Componível

O módulo central [`src/core/api/httpClient.ts`](src/core/api/httpClient.ts) padroniza toda comunicação com a Skybook Backend API:

1. **Injeção de W3C `traceparent`:** Toda requisição gera um cabeçalho compatível com a especificação W3C (`00-<32-hex-traceId>-<16-hex-spanId>-01`), permitindo rastreamento contínuo desde o clique no navegador até logs MDC e eventos Outbox no PostgreSQL.
2. **Composição de `AbortSignal` + Timeout de 15s:** Combina sinais de cancelamento de rota/TanStack Query com um timeout defensivo de 15 segundos, eliminando requisições penduradas em conexões móveis instáveis.
3. **Autenticação & Limpeza em `401`:** Injeta `Authorization: Bearer <token>` automaticamente e limpa o estado de sessão ao receber `401 Unauthorized` para evitar estado autenticado zumbi.
4. **Erros Tipados (`ApiClientError`):** Converte respostas de erro da API em objetos tipados carregando `status`, `code`, `message`, `traceId` e `fieldErrors` para feedback preciso na UI.

---

## 10. Sincronização SSE em Tempo Real e Modo Preview Offline

```mermaid
sequenceDiagram
    autonumber
    actor Traveler as Viajante
    participant UI as CabinExplorerSeatPage
    participant SSE as useSeatStream (EventSource)
    participant API as Skybook Backend (:8080)
    participant Preview as Preview Fallback

    Traveler->>UI: Abre /flights/{flightId}/seats
    UI->>API: GET /api/v1/flights/{id}/seats
    alt Backend Disponível
        API-->>UI: Mapa inicial de assentos
        UI->>SSE: Conecta GET /api/v1/flights/{id}/seats/stream
        API-->>SSE: Evento seat.status.changed (12A -> HELD)
        SSE->>UI: Atualiza cache TanStack Query instantaneamente
        Note over SSE: Em queda de rede: reconexão automática com backoff exponencial
    else Backend Offline / Inacessível
        API--xUI: Erro de rede / timeout
        UI->>Preview: Carrega layout demonstrativo A380/B777 com banner informativo não intrusivo
    end
```

- Quando o backend Spring Boot não está rodando localmente, páginas de descoberta, busca de voos e explorador de cabines degradam graciosamente para um catálogo demonstrativo realista com aviso claro e discreto — permitindo avaliar UX, 3D, acessibilidade e responsividade instantaneamente.

---

## 11. Motor de Aviação 3D Procedural (A380-800 & B777-300ER)

O arquivo [`src/features/immersive-3d/airbusGeometry.ts`](src/features/immersive-3d/airbusGeometry.ts) gera toda a geometria das aeronaves em TypeScript puro sobre `THREE.BufferGeometry`:

- **Fuselagem Bipartida (*Lofting*):** Gera seção inferior e concha superior recortável (permitindo inspeção limpa da cabine interna no modo cutaway), com seção transversal elíptica diferenciada entre widebody de dois andares (**Airbus A380-800 Prestige**) e widebody bimotor de fuselagem longa (**Boeing 777-300ER Sovereign**).
- **Cabine de Pilotos Envidraçada:** Molduras e janelas do cockpit posicionadas geometricamente no nariz aerodinâmico.
- **Asas Simétricas & Empenagem:** Perfis aerodinâmicos bombordo/estibordo espelhados com exatidão matemática, escala proporcional de envergadura (`0.94` para B777-300ER), estabilizadores horizontais, estabilizador vertical, *wingtip fences / raked wingtips* e naceles de turbina geradas por revolução (`LatheGeometry`).
- **Atmosfera & Câmeras:** Alternância imediata entre iluminação **Dia (Daylight)** e **Pôr do Sol (Golden Hour)**, presets de câmera (externa, cabine, cockpit, asa) e modo **Tela Cheia 3D** com captura de foco e tecla `Esc` para retorno seguro.
- **Verificação Matemática Caixa Branca:** [`airbusGeometry.whitebox.test.ts`](src/features/immersive-3d/airbusGeometry.whitebox.test.ts) audita todos os vértices e normais gerados garantindo `0` coordenadas `NaN`/`Infinity`, bounding boxes finitos e simetria geométrica.

---

## 12. Resiliência WebGL e Mapa de Deck 2D Acessível

Ambientes corporativos, VMs sem GPU ou dispositivos móveis econômicos podem falhar ao criar contextos WebGL. O Skybook elimina esse ponto único de falha em 3 camadas:
1. **Detecção Antecipada (`useWebGLSupport`):** Sondagem segura de contexto WebGL antes de montar o canvas R3F.
2. **Fronteira de Erro Dedicada (`WebGLErrorBoundary`):** Captura qualquer exceção de inicialização ou perda de contexto 3D e troca automaticamente para a visualização 2D sem quebrar o restante da página.
3. **Mapa 2D Operável por Teclado (`SeatDeckMap2D`):** Representa todas as cabines e fileiras com contraste WCAG AA, navegação por setas (`useRovingTabIndex`), rótulos ARIA descritivos (número do assento, classe, status e taxa extra) e seleção idêntica à do palco 3D.

---

## 13. Design System, WCAG 2.1 AA e Responsividade Dobráveis 2026

### Sistema Tipográfico e Tokens (`src/shared/theme/tokens.ts`)
- **`Fraunces`:** Display serif editorial para títulos de destinos, narrativas e manchetes.
- **`Plus Jakarta Sans`:** Corpo geométrico limpo para formulários, filtros e controles de interface.
- **`JetBrains Mono`:** Monoespaçada de precisão para códigos IATA, horários, assentos, tarifas e assinaturas `SKYBOOK-V2`.

### Checklist WCAG 2.1 AA Implementado
- *Skip link* para conteúdo principal (`hasSkipLink: true`).
- Landmarks semânticos (`<main>`, `<footer>`, `<nav>`) presentes em todas as rotas.
- `useRovingTabIndex` no deck 2D e navegação; `useFocusTrap` em modais, `ConfirmDialog`, drawers e modo tela cheia 3D.
- Suporte a `prefers-reduced-motion` reduzindo transições e movimentos de câmera.
- *ARIA Live Regions* anunciando mudanças de hold, toasts e contagem regressiva.

### Matriz Responsiva Auditada via Playwright (5 Viewports — 0px Overflow)
| Perfil de Dispositivo | Resolução | Overflow Horizontal | `main` / `footer` / `skip` | CLS | Erros Runtime |
|---|---|---|:---:|:---:|:---:|
| **Desktop** | `1440 × 900` | **0 px** | OK | **0** | **0** |
| **Ultrawide** | `2560 × 1080` | **0 px** | OK | **0** | **0** |
| **Mobile** | `390 × 844` | **0 px** | OK | **0** | **0** |
| **Foldable Cover (Dobrável Fechado)** | `344 × 882` | **0 px** | OK | **0** | **0** |
| **Foldable Inner (Dobrável Aberto)** | `717 × 512` | **0 px** | OK | **0** | **0** |

---

## 14. Carteira Digital, Verificador HMAC SKYBOOK-V2, Calendário .ics e PDF Lazy

- **Verificador Criptográfico (`BoardingPassVerifier.tsx`):** Permite colar ou inspecionar um payload QR `SKYBOOK-V2` e validá-lo via `POST /api/v1/boarding-passes/verify` contra a assinatura HMAC-SHA256 do backend, exibindo feedback claro de autenticidade ou adulteração.
- **Exportação de Calendário (`calendarExport.ts`):** Gera arquivos `.ics` (RFC 5545) diretamente no navegador contendo número do voo, aeroportos, horários UTC e código PNR.
- **Exportação PDF Sob Demanda (`exportBoardingPassPdf.ts`):** Carrega `jspdf` dinamicamente via `const { jsPDF } = await import('jspdf')` apenas no clique explícito em **Exportar PDF**, evitando penalizar o carregamento inicial de `/boarding-passes` com chunks de renderização PDF.

---

## 15. Matriz de Cenários de Falha e Resiliência no Cliente

| # | Cenário de Falha | Comportamento Esperado | Garantia no Skybook Frontend |
|---|---|---|---|
| **1** | **Backend `:8080` offline** | Descoberta, busca e explorador seguem navegáveis | Modo *preview* gracioso com banner informativo discreto |
| **2** | **Dispositivo sem GPU WebGL** | Seleção de assento nunca trava | `useWebGLSupport` renderiza `SeatDeckMap2D` diretamente |
| **3** | **Crash de contexto WebGL durante uso** | Isolamento da falha sem derrubar a página | `WebGLErrorBoundary` captura o erro e ativa fallback 2D |
| **4** | **Queda de rede no stream SSE** | Sem tempestade de reconexões | `useSeatStream` reconecta com backoff exponencial controlado |
| **5** | **Token JWT expirado (`401`)** | Sem estado autenticado fantasma | `httpClient.ts` limpa sessão e `RequireAuth` redireciona preservando `location.state.from` |
| **6** | **API lenta (> 15s) ou mudança de rota** | Sem race conditions de respostas antigas | Composição de `AbortSignal` + timeout de 15s em `httpClient.ts` |
| **7** | **Erro de validação ou conflito `409` da API** | Feedback acionável no idioma ativo | `ApiClientError` expõe `code`, `fieldErrors` e dispara toast acessível |
| **8** | **Exceção não tratada de renderização React** | Recuperação limpa sem tela branca | `AppErrorBoundary` exibe interface de fallback com recuperação |
| **9** | **`localStorage` bloqueado / modo privado** | App inicializa normalmente | Leituras/escritas encapsuladas com fallback seguro em memória |
| **10** | **Acesso a URL inexistente** | Navegação não quebra | Rota `*` renderiza `NotFoundPage` editorial com retorno rápido |

---

## 16. Jornada Ponta a Ponta do Viajante (Frontend <-> Backend)

```mermaid
sequenceDiagram
    autonumber
    actor Traveler as Viajante
    participant FE as Skybook Frontend (React 19)
    participant API as Skybook Backend (Java 21)

    Traveler->>FE: Explora 16 destinos (/) e busca voo (/flights)
    FE->>API: GET /api/v1/flights?origin=GRU&destination=HND
    API-->>FE: Lista paginada de voos (A380 / B777)

    Traveler->>FE: Abre mapa 3D/2D (/flights/{id}/seats) e escolhe 12A
    FE->>API: GET /seats + SSE /seats/stream + POST /seats/hold (JWT)
    API-->>FE: 200 OK (holdExpiresAt = +10 min) + evento SSE HELD

    Traveler->>FE: Preenche manifesto Zod e preferências (/passengers)
    FE->>API: POST /api/v1/reservations (currency=BRL)
    API-->>FE: 201 Created (bookingCode, total autoritativo, PII mascarado)

    Traveler->>FE: Confirma pagamento (/checkout/{reservationId})
    FE->>API: POST /api/v1/payments (Idempotency-Key)
    API-->>FE: 200 OK (SUCCEEDED)

    Traveler->>FE: Abre carteira (/boarding-passes) e verifica QR / exporta PDF
    FE->>API: GET /api/v1/boarding-passes + POST /verify
    API-->>FE: Assinatura SKYBOOK-V2 HMAC-SHA256 válida
```

---

## 17. Inventário Completo de Rotas e Telas (Code-Splitting)

Definidas em [`src/app/routes.tsx`](src/app/routes.tsx) com `React.lazy` + `Suspense` e guarda de sessão `RequireAuth`:

| Rota | Componente | Auth | Chunk | Responsabilidades Principais |
|---|---|:---:|:---:|---|
| `/` | `HomePage` | Pública | Inicial | Hero full-viewport com narrativas por destino, busca rápida, coleções, frota e histórias |
| `/destinations` | `DestinationDiscoveryPage` | Pública | Lazy | Grade dos 16 hubs globais filtráveis por região + `GlobalRouteMap` interativo |
| `/destinations/:code` | `DestinationDetailPage` | Pública | Lazy | Guia completo da cidade, coordenadas, marcos, experiências locais e link direto de voos |
| `/flights` | `FlightSearchPage` | Pública | Lazy | Busca ida/volta, filtros, multi-moeda e `FlightCompareDrawer` (até 3 voos) |
| `/aircraft` | `AircraftExplorerPage` | Pública | Lazy | Explorador 3D/2D dedicado de **A380-800** & **B777-300ER** com Dia / Golden Hour |
| `/flights/:flightId/seats` | `CabinExplorerSeatPage` | Pública / JWT | Lazy | Cutaway 3D + mapa 2D acessível, SSE ao vivo, estimativa tarifária e hold countdown |
| `/flights/:flightId/passengers` | `PassengersPage` | **JWT** | Lazy | Manifesto validado com Zod (1–6 viajantes), `OnboardPreferencesPanel` e `RouteMapSvg` |
| `/checkout/:reservationId` | `CheckoutPage` | **JWT** | Lazy | Resumo autoritativo, countdown do hold, controle sandbox e pagamento idempotente |
| `/boarding-passes` | `BoardingPassesPage` | **JWT** | Lazy | Carteira digital, QR Code, verificador `SKYBOOK-V2`, `.ics` e PDF sob demanda |
| `/boarding-passes/:reservationId` | `BoardingPassesPage` | **JWT** | Lazy | Visualização focada nos cartões de uma reserva específica |
| `/profile` | `ProfilePage` | **JWT** | Lazy | Companheiro de viagem com `TravelTimeline`, futuras/histórico, `ConfirmDialog` e edição |
| `/auth/login` & `/auth/register` | `LoginPage` / `RegisterPage` | Pública | Lazy | Fluxos editoriais split-screen preservando rota de retorno pós-login |
| `*` | `NotFoundPage` | Pública | Lazy | Página 404 editorial com links de recuperação |

---

## 18. Telemetria Core Web Vitals e Engenharia de Performance

- **Code-Splitting Estratégico ([`vite.config.ts`](vite.config.ts)):** Separação explícita de `manualChunks` para `three` (`three`, `@react-three/fiber`, `@react-three/drei`) e `pdf` (`jspdf`), mantendo o chunk principal de entrada em **`84.83 KB` gzip** (30% abaixo do limite de `120 KB`).
- **Pipeline de Imagens WebP (`scripts/optimize-images.mjs`):** Converte e dimensiona toda a fotografia editorial para variantes responsivas em `/images/opt/`, mantendo todo o acervo de 1280w em **`3.85 MB`** (limite `5.5 MB`).
- **Telemetria Real (`src/core/telemetry/webVitals.ts`):** Instrumenta `LCP`, `CLS` e `INP` diretamente via `PerformanceObserver` nativo do navegador (métricas observadas na auditoria E2E v5: **CLS `0`**, **LCP `572 ms`**, **INP `400 ms`**).

---

## 19. Estrutura do Repositório

```text
skybook-frontend/
├── .github/workflows/
│   └── ci.yml                            # Typecheck, Vitest, Build, check:arch, Playwright E2E, Trivy
├── e2e/
│   ├── booking-flow.spec.ts              # Fluxo completo de navegação e reserva
│   ├── editorial-experience.spec.ts      # Descoberta de destinos, i18n e frota
│   └── distinguished-blackbox.spec.ts    # Auditoria caixa-preta multi-viewport
├── public/images/                        # Fotografia editorial + variantes WebP (/images/opt/)
├── scripts/
│   ├── check-budgets.mjs                 # Gate arquitetural automatizado
│   └── optimize-images.mjs               # Otimização responsiva WebP
├── src/                                  # 142 arquivos TypeScript/TSX (0 >= 500 linhas, 0 any)
│   ├── app/                              # App.tsx, routes.tsx
│   ├── core/                             # api, catalog, i18n, store, telemetry, types
│   ├── features/                         # 13 domínios verticais
│   ├── shared/                           # components, hooks, theme, utils
│   └── test/                             # setup.ts (Vitest + Testing Library)
├── .dockerignore                         # Exclui node_modules, dist, .git e artefatos de teste
├── .env.example
├── Dockerfile                            # Multi-stage node:22-alpine (dev Vite HMR + prod nginx:1.27)
├── docker-compose.dev.yml                # Container dev standalone (Bind Mount + /app/node_modules + Compose Watch)
├── index.html                            # Fontes + script anti-flash pré-hidratação
├── nginx.conf                            # Cache imutável, proxy SSE /api/, 4 headers defensivos
├── package.json
├── playwright.config.ts                  # Startup determinístico com webServer
├── tsconfig.json                         # strict: true
└── vite.config.ts                        # manualChunks (three, pdf) + Vitest jsdom
```

---

## 20. Pilha Tecnológica Completa

| Tecnologia | Versão Real no Projeto | Papel no Ecossistema |
|---|---|---|
| **React & React DOM** | 19.1.0 | UI declarativa, `Suspense` e code-splitting por rota |
| **TypeScript** | 5.8.2 (`strict`) | Tipagem estática estrita com **0 escapes `any`** |
| **Vite** | 6.2.5 | Bundler ESM, chunks manuais (`three`, `pdf`) e dev proxy `/api` |
| **Three.js / R3F / Drei** | 0.175.0 / 9.1.0 / 10.0.4 | Motor 3D procedural A380-800 & B777-300ER |
| **Styled Components** | 6.1.17 | Design system baseado em tokens e isolamento de estilos |
| **React Router DOM** | 7.5.0 | Roteamento SPA com rotas protegidas (`RequireAuth`) |
| **TanStack Query** | 5.71.5 | Cache assíncrono de servidor, retries e invalidação |
| **Zustand** | 5.0.3 | Micro-stores síncronas sem boilerplate |
| **React Hook Form & Zod** | 7.55.0 / 3.24.2 | Formulários performáticos com validação de schema |
| **jsPDF & qrcode.react** | 4.2.1 / 4.2.0 | QR Code vetorial + geração de PDF lazy-loaded |
| **Vitest & Testing Library** | 3.1.1 / 16.3.0 | 32 suítes / 69 testes unitários, contrato, caixa branca e caixa preta |
| **Playwright** | 1.65.1 | Testes E2E multi-viewport (Desktop, Ultrawide, Mobile e Dobráveis) |

---

## 21. Estratégia de Testes Automatizados (Vitest & Playwright)

Todos os números abaixo refletem **execuções reais verificadas** (`npm run typecheck`, `npm test`, `npm run build`, `npm run check:arch` e auditoria Playwright em 5 viewports):

```text
Resultados Verificados (Typecheck + Build + Budgets + Vitest + Playwright):
  TypeScript (tsc --noEmit):    0 erros
  Vite Production Build:        2.593 módulos compilados sem falhas
  check:arch (Budgets Gate):    142 arquivos | 0 >= 500 linhas | 0 any | Main 84.83 KB gzip | WebP 3.85 MB
  Vitest Suite Completa:        32 / 32 suítes APROVADAS | 69 / 69 testes APROVADOS (0 falhas)
  Playwright 5-Viewport E2E:    5 / 5 viewports 0px overflow | CLS 0 | LCP 572ms | INP 400ms | 0 erros runtime
```

### Detalhamento das 32 Suítes Vitest
| Camada de Teste | Suítes Representativas | O Que Valida |
|---|---|---|
| **Schemas Zod** | `auth.schema.test.ts`, `passengers.schema.test.ts` | Contratos de login, registro e manifesto (1–6 passageiros, `birthDate` no passado) |
| **Stores Zustand** | `stores.whitebox.test.ts` | `authStore`, `bookingStore`, `currencyStore`, `themeStore`, `toastStore`, `localeStore` |
| **Catálogo & Paridade i18n** | `catalogAndI18n.contract.test.ts` | 16 hubs globais, integridade de assets e paridade recursiva 100% EN/PT-BR |
| **Contratos API & SSE** | `apiClients.contract.test.ts`, testes de `httpClient` e `useSeatStream` | W3C `traceparent`, timeout 15s, limpeza em `401` e backoff SSE |
| **Geometria 3D (Caixa Branca)** | `airbusGeometry.whitebox.test.ts` | Coordenadas finitas sem `NaN`, normais válidas e proporção A380 vs. B777 (`0.94`) |
| **Hooks & Utilitários** | `utilsAndHooks.whitebox.test.tsx` | Formatação multi-moeda, `fare.ts`, `.ics`, `useRovingTabIndex`, `useFocusTrap`, `useWebGLSupport` |
| **UI Caixa Preta** | `AuthPages.blackbox.test.tsx`, `FlightSearchUi.blackbox.test.tsx`, `JourneyAndSeatUi.blackbox.test.tsx`, `BoundariesAndShell.blackbox.test.tsx` | Fluxos reais de login/registro, busca/comparação, preferências, deck 2D, boundaries e shell |

---

## 22. Gate de Orçamentos Arquiteturais (`check-budgets.mjs`)

O script [`scripts/check-budgets.mjs`](scripts/check-budgets.mjs) falha o build automaticamente caso qualquer métrica de disciplina arquitetural seja violada:

| Regra Enforced | Limite Configurado | Valor Verificado Atual | Status |
|---|---|:---:|:---:|
| **Tamanho máximo por arquivo em `src/`** | `< 500 linhas` | `0` arquivos &ge; 500 linhas (em `142` arquivos) | PASS |
| **Escapes de tipagem (`as any` / `: any`)** | `0` | **`0`** | PASS |
| **Tamanho do chunk principal `index-*.js` gzip** | `&le; 120 KB` | **`84.83 KB`** | PASS |
| **Biblioteca WebP 1280w otimizada** | `&le; 5.5 MB` | **`3.85 MB`** | PASS |

---

## 23. Containerização Edge e Hardening Nginx

```mermaid
graph TD
    Browser["Navegador (Desktop / Mobile / Dobrável)"] -->|"HTTP :8080 / :3000"| Nginx["nginx-unprivileged:1.27-alpine (Non-Root + Gzip + 4 Security Headers)"]
    Nginx -->|"/assets/* (1y immutable)"| Static["SPA Dist Bundle (84.83 KB gzip)"]
    Nginx -->|"/images/opt/* (30d cache)"| Media["WebP Library (3.85 MB)"]
    Nginx -->|"/api/* (proxy_buffering off, 360s)"| Backend["Skybook Backend (:8080 REST + SSE)"]
```

### Diretivas Críticas em [`nginx.conf`](nginx.conf)
```nginx
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

location /api/ {
    proxy_pass http://backend:8080;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_buffering off;
    proxy_read_timeout 360s;
}
```

- **Streaming SSE Sem Buffering:** `proxy_buffering off` + `proxy_read_timeout 360s` garantem entrega instantânea de eventos de assento sem retenção de buffer no Nginx.
- **SPA Fallback Limpo:** `try_files $uri $uri/ /index.html;` assegura deep-linking direto em qualquer rota (`/destinations/HND`, `/flights/.../seats`).

---

## 24. Pipeline CI/CD e Playwright `webServer` Determinístico

O workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) combinando [`playwright.config.ts`](playwright.config.ts) executa em toda alteração:
1. `npm run typecheck` (`tsc --noEmit`).
2. `npm test` (32 suítes / 69 testes Vitest).
3. `npm run build` (`tsc -b && vite build`).
4. `npm run check:arch` (orçamentos de código, tipos, gzip e WebP).
5. `npm run test:e2e` utilizando o bloco determinístico `webServer` do Playwright (aguardando readiness real da porta HTTP em vez de `sleep` fixo).
6. Varredura de vulnerabilidades Trivy no repositório.

---

## 25. Instruções de Execução, Scripts e Variáveis de Ambiente

```bash
# 1. Instalar dependências
npm install

# 2. Subir servidor de desenvolvimento (http://localhost:5173 com proxy /api -> localhost:8080)
npm run dev

# 2b. Ou rodar em Docker Dev (Bind Mount + Vite HMR + /app/node_modules isolado)
docker compose -f docker-compose.dev.yml up --build
# Ou com Compose Watch:
docker compose -f docker-compose.dev.yml watch

# 3. Executar todos os quality gates locais
npm run typecheck        # Checagem estrita TypeScript (tsc --noEmit)
npm test                 # Suíte Vitest (32 suítes / 69 testes)
npm run build            # Build de produção Vite (2.593 módulos)
npm run check:arch       # Gate de orçamento (< 500 linhas, 0 any, gzip <= 120 KB, WebP <= 5.5 MB)
npm run test:e2e         # Playwright E2E com startup determinístico via webServer
npm run optimize:images  # Otimização responsiva WebP
```

| Variável | Padrão Local | Descrição |
|---|---|---|
| `VITE_API_BASE_URL` | `/api/v1` (ou `http://localhost:8080/api/v1` via `.env.example`) | URL base da Skybook Backend API |
| `VITE_PROXY_TARGET` | `http://localhost:8080` (`http://backend:8080` no Docker Compose) | Destino do proxy dev para requisições `/api` |
| `CHOKIDAR_USEPOLLING` | `false` (`true` no Docker Dev no Windows) | Ativa polling no file watcher para hot reload confiável em container |
| `E2E_BASE_URL` | `http://localhost:5173` (gerenciada pelo `webServer` do Playwright) | URL alvo para execução das specs E2E |

---

## 26. Decisões Arquiteturais e Escopo Deliberado (Anti-Overengineering)

- **Por que Three.js Procedural em vez de arquivos `.glb` de dezenas de MB?** Mantém a geometria determinística, leve, adaptável em tempo real entre **A380-800** e **B777-300ER**, e 100% testável matematicamente em Vitest sem depender de CDNs 3D lentos.
- **Por que TanStack Query + Zustand em vez de Redux / GraphQL / Micro-Frontends?** Separação limpa entre cache de servidor e micro-stores síncronas entrega bundle inicial de **`84.83 KB` gzip**, zero boilerplate e zero arquivos acima de 500 linhas.
- **Por que `jsPDF` sob demanda (`await import('jspdf')`)?** Evita carregar centenas de KB de geração PDF quando o viajante abre `/boarding-passes` apenas para apresentar ou verificar seu QR Code `SKYBOOK-V2`.
- **Por que `styled-components` isolado em `*.styles.ts`?** Permite design system com tokens dinâmicos de tema Claro/Escuro/Sistema mantendo JSX semântico e arquivos enxutos.

---

## 27. Revisão Técnica e Quality Gate (Distinguished Audit v5)

```text
==================================================================
          SKYBOOK FRONTEND — DISTINGUISHED AUDIT v5 GATE
==================================================================
  TYPESCRIPT STRICT:    0 ERRORS | 0 EXPLICIT 'any'
  VITE BUILD:           2,593 MODULES BUILT CLEANLY
  ARCHITECTURE GATE:    142 FILES | 0 >= 500 LINES | 84.83 KB GZIP
  MEDIA BUDGET:         3.85 MB WEBP (LIMIT 5.5 MB)
  VITEST SUITE:         32 / 32 SUITES | 69 / 69 TESTS PASSING
  PLAYWRIGHT 5-VIEW:    0px OVERFLOW | CLS 0 | 0 RUNTIME ERRORS
  EDGE SECURITY:        4 NGINX HEADERS + SSE PROXY HARDENED
  STATUS:               VERIFIED / PRODUCTION-READY SPA
==================================================================
```

---

## 28. Roadmap e Autor

- [x] Catálogo editorial de 16 hubs globais com paridade recursiva 100% EN / PT-BR.
- [x] Motor 3D procedural A380-800 Prestige & B777-300ER Sovereign + fallback 2D WCAG 2.1 AA.
- [x] SSE ao vivo, verificador criptográfico `SKYBOOK-V2`, exportação `.ics` e `jsPDF` lazy-loaded.
- [x] Orçamentos arquiteturais automatizados (`check:arch`), Playwright 5 viewports (incluindo dobráveis) e Nginx edge hardened.
- [ ] Suporte PWA instalável com cache offline de cartões de embarque já emitidos.
- [ ] Modo de comparação multi-trecho com mapa geodésico interativo de conexões.

**Autor:** Yuri Vieira  
**GitHub:** [https://github.com/DevYuriVieira](https://github.com/DevYuriVieira)

---

## 29. Apêndice Técnico A — Especificação 3D Procedural, Tokens de Tema e Matriz de Acessibilidade

### 29.1 Componentes Geométricos em [`src/features/immersive-3d/airbusGeometry.ts`](src/features/immersive-3d/airbusGeometry.ts)

| Componente 3D | Técnica Matemática | Diferenciação A380-800 Prestige vs. B777-300ER Sovereign |
|---|---|---|
| **Fuselagem Inferior & Superior** | *Lofting* paramétrico com seção elíptica recortável (modo cutaway) | Perfil de dois decks (A380) vs. fuselagem longa de deck único amplo (B777) |
| **Para-Brisa & Moldura do Cockpit** | Painéis envidraçados posicionados sobre a curva do cone nasal | Geometria de nariz calibrada para visibilidade frontal realista |
| **Asas Simétricas (Bombordo/Estibordo)** | Perfil aerodinâmico com espelhamento de coordenadas X | Escala proporcional de envergadura **`1.00`** (A380) vs. **`0.94`** (B777) |
| **Empenagem Horizontal & Vertical** | Superfícies trapezoidais com flecha aerodinâmica | Estabilizadores proporcionais ao comprimento da fuselagem |
| **Wingtips** | *Wingtip fences* (A380) e *raked wingtips* (B777) | Silhueta fiel reconhecível em câmera externa |
| **Naceles de Turbina** | `THREE.LatheGeometry` por revolução de perfil aerodinâmico | 4 motores sob asas (A380) vs. 2 motores GE90 de grande diâmetro (B777) |

### 29.2 Sistema de Tokens & Modos de Tema (`src/shared/theme/tokens.ts`)

| Categoria de Token | Modo Claro (*Editorial Ivory*) | Modo Escuro (*Midnight Cabin*) | Propósito Visual |
|---|---|---|---|
| **Superfície Primária** | Marfim arquitetônico quente | Ardósia noturna profunda | Conforto prolongado de leitura e contraste AA |
| **Superfície Elevada** | Papel fosco com borda sutil | Vidro escurecido com borda hairline | Hierarquia clara em cards, drawers e modais |
| **Acento Principal** | Verde esmeralda aviação / dourado champanhe | Ouro suave / esmeralda luminosa | CTAs principais, assentos selecionados e focos |
| **Status de Assento** | Disponível / Selecionado / Hold / Ocupado | Tokens de alto contraste dedicados | Distinção inequívoca tanto no palco 3D quanto no deck 2D |
| **Tipografia** | `Fraunces` · `Plus Jakarta Sans` · `JetBrains Mono` | Mesma hierarquia com pesos ajustados | Clareza editorial e telemetria precisa de voo |

### 29.3 Matriz de Interação por Teclado e ARIA (WCAG 2.1 AA)

| Widget / Fluxo | Atalhos de Teclado Suportados | Semântica ARIA & Hooks |
|---|---|---|
| **Global Shell** | `Tab` no topo revela *Skip to content* | `<main>`, `<nav>`, `<footer>`, `aria-current="page"` |
| **Deck 2D (`SeatDeckMap2D`)** | Setas direcionais (`ArrowUp/Down/Left/Right`), `Enter`/`Space` | `useRovingTabIndex`, `role="grid"` / `aria-pressed`, rótulo completo de cabine/preço |
| **Modais, Drawers & 3D Fullscreen** | `Tab` ciclado internamente, `Esc` fecha e restaura foco | `useFocusTrap`, `role="dialog"`, `aria-modal="true"` |
| **Toasts & Hold Countdown** | Anúncio automático sem roubar foco | `aria-live="polite"` / `role="status"` |
| **Formulários (Auth & Manifesto)** | Navegação linear + submissão via `Enter` | `aria-invalid`, `aria-describedby` ligando erros Zod |

---

## 30. Apêndice Técnico B — Superfície de Clientes API, Catálogo Vitest e Configs de Produção

### 30.1 Mapeamento Completo dos Clientes em `src/core/api/`

| Módulo Cliente | Endpoints Backend Consumidos | Chave TanStack Query / Comportamento | Fallback Offline |
|---|---|---|---|
| `authApi.ts` | `POST /auth/login`, `POST /auth/register`, `GET/PUT /users/me` | Atualiza `authStore`; limpa sessão em `401` | Mensagem clara de indisponibilidade |
| `airportsApi.ts` | `GET /airports?q=` | `['airports', q]` com cache prolongado | Catálogo local dos 16 hubs |
| `currencyApi.ts` | `GET /currencies/rates` | Hidrata `currencyStore` (`USD`, `BRL`, `EUR`) | Taxas fallback locais determinísticas |
| `flightsApi.ts` | `GET /flights`, `GET /flights/{id}` | `['flights', filters]` + `['flight', id]` | Voos demonstrativos A380 & B777 |
| `seatsApi.ts` | `GET /flights/{id}/seats`, `POST/DELETE /seats/hold`, SSE `/seats/stream` | Patch instantâneo no cache via `useSeatStream` | Deck preview interativo 3D/2D |
| `reservationsApi.ts` | `POST /reservations`, `GET /reservations`, `POST /{id}/cancel` | Invalida lista de reservas e assentos após mutação | Erro tipado `ApiClientError` |
| `paymentsApi.ts` | `POST /payments` | Envia `idempotencyKey` única por tentativa | Erro tipado com retry seguro |
| `boardingPassesApi.ts` | `GET /boarding-passes`, `POST /boarding-passes/verify` | Valida assinatura `SKYBOOK-V2` HMAC-SHA256 | Validação estrutural local |

### 30.2 Configuração de Chunks & Ambiente de Teste (`vite.config.ts`)

```ts
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  server: {
    port: 5173,
    proxy: { '/api': { target: 'http://localhost:8080', changeOrigin: true } },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          pdf: ['jspdf'],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    testTimeout: 15000,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    exclude: ['e2e/**', 'node_modules/**'],
  },
});
```

### 30.3 Script Anti-Flash e Gate de Orçamento (`scripts/check-budgets.mjs`)

```text
=== Skybook Principal Architecture Budget Report ===
Source files audited     : 142
Files >= 500 lines       : 0
Explicit any escapes     : 0
Main index.js gzip size  : 84.83 KB (limit: 120 KB)
Optimized 1280w WebP     : 3.85 MB (limit: 5.5 MB)
Architecture budgets PASSED.
```

- **Por que esse gate importa em nível Staff:** Ao invés de depender de revisão manual para impedir arquivos monolíticos de 1.200 linhas, escapes `as any` ou regressões silenciosas de bundle (como importar `jspdf` ou `three` no chunk inicial), `npm run check:arch` transforma boas práticas em contrato automatizado que quebra o CI imediatamente em qualquer regressão.

---

## 31. Apêndice Técnico C — Inventário Integral das 32 Suítes Vitest e 3 Specs Playwright

Para rastreabilidade completa de auditoria, esta tabela enumera **todas as 32 suítes Vitest reais** (`69 / 69` testes aprovados, `0` falhas) organizadas por camada de engenharia:

| # | Arquivo de Teste (`src/...`) | Tipo de Teste | Escopo & Invariantes Verificadas |
|---:|---|---|---|
| 1 | `src/app/App.test.tsx` | Integração Shell | Montagem do app raiz, provedores de tema/query e navegação inicial |
| 2 | `src/core/api/apiClients.contract.test.ts` | Contrato API | Rotas, métodos HTTP, headers e serialização de todos os clientes REST |
| 3 | `src/core/api/httpClient.whitebox.test.ts` | Caixa Branca | Injeção W3C `traceparent`, timeout 15s, `AbortSignal`, limpeza em `401` e `ApiClientError` |
| 4 | `src/core/catalog/catalogAndI18n.contract.test.ts` | Contrato i18n | 16 hubs globais, integridade de mídia WebP e paridade recursiva 100% EN / PT-BR |
| 5 | `src/core/i18n/i18nHero.test.tsx` | Integração i18n | Alternância de idioma em tempo real e narrativas exclusivas por slide no Hero |
| 6 | `src/core/store/bookingStore.test.ts` | Unitário Store | Seleção/remoção de assentos, limite máximo e reset atômico de estado |
| 7 | `src/core/store/currencyStore.boundary.test.ts` | Fronteira | Arredondamento, moedas não mapeadas e fallback de taxa de câmbio |
| 8 | `src/core/store/currencyStore.test.ts` | Unitário Store | Conversão `USD` / `BRL` / `EUR` e formatação regional |
| 9 | `src/core/store/stores.whitebox.test.ts` | Caixa Branca | `authStore`, `bookingStore`, `currencyStore`, `themeStore`, `toastStore` e `localeStore` |
| 10 | `src/core/telemetry/webVitals.test.ts` | Unitário Telemetria | Coleta defensiva de `LCP`, `CLS` e `INP` sem quebrar ambientes sem `PerformanceObserver` |
| 11 | `src/features/auth/auth.schema.test.ts` | Contrato Zod | Regras de e-mail válido, comprimento mínimo de senha e confirmação |
| 12 | `src/features/auth/AuthPages.blackbox.test.tsx` | Caixa Preta UI | Fluxos completos de `LoginPage`, `RegisterPage` e redirecionamento `RequireAuth` |
| 13 | `src/features/boarding-pass/BoardingPassCard.test.tsx` | Componente UI | Renderização do cartão digital, QR Code, `.ics` e gatilho lazy PDF |
| 14 | `src/features/boarding-pass/BoardingPassVerifier.blackbox.test.tsx` | Caixa Preta UI | Verificação criptográfica `SKYBOOK-V2` válida, adulterada e fallback offline |
| 15 | `src/features/destinations/DestinationDiscoveryPage.test.tsx` | Componente UI | Filtragem dos 16 destinos por região (`Asia`, `Europe`, `Middle East`, `Americas`, `Oceania`) |
| 16 | `src/features/destinations/GlobalRouteMap.test.tsx` | Componente UI | Interatividade dos marcadores geográficos e seleção de hubs |
| 17 | `src/features/flight-search/FlightCompareDrawer.test.tsx` | Componente UI | Comparação lado a lado de até 3 voos e remoção individual |
| 18 | `src/features/flight-search/FlightSearchUi.blackbox.test.tsx` | Caixa Preta UI | Busca ida/volta, filtros avançados e ordenação de resultados |
| 19 | `src/features/immersive-3d/airbusGeometry.whitebox.test.ts` | Caixa Branca 3D | Validação matemática de vértices finitos (zero `NaN`), normais e escala B777 (`0.94`) |
| 20 | `src/features/immersive-3d/sceneConfig.whitebox.test.ts` | Caixa Branca 3D | Presets de câmera, iluminação Dia vs. Golden Hour e mapeamento de cabines |
| 21 | `src/features/journey/JourneyAndSeatUi.blackbox.test.tsx` | Caixa Preta UI | Painel de jornada, seleção de cabine e estimativa tarifária integrada |
| 22 | `src/features/journey/RouteMapSvg.test.tsx` | Componente SVG | Renderização geodésica entre pares IATA com coordenadas válidas |
| 23 | `src/features/passengers/OnboardPreferencesPanel.blackbox.test.tsx` | Caixa Preta UI | Seleção de gastronomia (`mealPreference`) e privilégio de solo (`groundPrivilege`) |
| 24 | `src/features/passengers/passengers.schema.test.ts` | Contrato Zod | Manifesto de 1 a 6 passageiros, documento obrigatório e `birthDate` no passado |
| 25 | `src/features/seat-selection/SeatDeckMap2D.test.tsx` | Acessibilidade 2D | Navegação por teclado, rótulos ARIA e estados `AVAILABLE` / `HELD` / `BOOKED` |
| 26 | `src/features/seat-selection/useSeatStream.resilience.test.ts` | Resiliência SSE | Reconexão com backoff exponencial e atualização reativa de assentos |
| 27 | `src/shared/components/BoundariesAndShell.blackbox.test.tsx` | Caixa Preta UI | `AppErrorBoundary`, `WebGLErrorBoundary`, `Navbar` e `Footer` |
| 28 | `src/shared/components/ConfirmDialog.test.tsx` | Acessibilidade UI | Abertura modal, `Esc` para cancelar e ação de confirmação destrutiva |
| 29 | `src/shared/hooks/useFocusTrap.test.tsx` | Acessibilidade Hook | Ciclo `Tab`/`Shift+Tab` dentro de modais e restauração do elemento focado |
| 30 | `src/shared/utils/calendarExport.test.ts` | Unitário RFC 5545 | Geração de arquivo `.ics` com `BEGIN:VCALENDAR`, UTC timestamps e PNR |
| 31 | `src/shared/utils/formatters.test.ts` | Unitário Utils | Formatação de duração de voo, datas localizadas e códigos de cabine |
| 32 | `src/shared/utils/utilsAndHooks.whitebox.test.tsx` | Caixa Branca | `fare.ts`, `useRovingTabIndex`, `useWebGLSupport` e utilitários transversais |

### 31.1 Suíte E2E Playwright (`e2e/` & `playwright.config.ts`)
- **`e2e/booking-flow.spec.ts`:** Navegação ponta a ponta desde a busca de voos até o fluxo de cabine e checkout.
- **`e2e/editorial-experience.spec.ts`:** Descoberta dos 16 hubs globais, alternância EN/PT-BR e explorador de aeronaves.
- **`e2e/distinguished-blackbox.spec.ts`:** Verificação caixa-preta de landmarks semânticos (`main`, `footer`, `skip link`), zero erros de runtime e zero overflow horizontal nos 5 viewports (Desktop, Ultrawide, Mobile e Dobráveis).

```ts
// playwright.config.ts — Startup determinístico sem sleep fixo
export default defineConfig({
  testDir: './e2e',
  timeout: 45_000,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: 'npm run preview -- --port 5173 --strictPort',
        url: 'http://localhost:5173',
        reuseExistingServer: !process.env.CI,
        timeout: 30_000,
      },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

---

## 32. Apêndice Técnico D — Blueprint Edge (Dockerfile, Nginx Completo, WebP & Fluxo Anti-Flash)

### 32.1 Multi-Stage [`Dockerfile`](Dockerfile)
```dockerfile
# syntax=docker/dockerfile:1

FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM deps AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]

FROM deps AS builder
COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:1.27-alpine AS prod
COPY --chown=101:101 nginx.conf /etc/nginx/conf.d/default.conf
COPY --chown=101:101 --from=builder /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=15s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost:8080/ || exit 1
```

### 32.2 Configuração Integral [`nginx.conf`](nginx.conf)
```nginx
server {
    listen 8080;
    server_name _;
    server_tokens off;

    root /usr/share/nginx/html;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/javascript application/json image/svg+xml;

    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable" always;
        add_header X-Content-Type-Options "nosniff" always;
    }

    location /images/opt/ {
        expires 30d;
        add_header Cache-Control "public, max-age=2592000" always;
        add_header X-Content-Type-Options "nosniff" always;
    }

    location /api/ {
        proxy_pass http://backend:8080;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header Connection "";
        proxy_buffering off;
        proxy_read_timeout 360s;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 32.3 Fluxo de Carregamento Zero-Flash & Lazy Assets
```mermaid
flowchart LR
    HTML["index.html (<head> Anti-Flash Script)"] -->|"1. Aplica data-theme antes do paint"| Entry["Main Chunk (84.83 KB gzip)"]
    Entry -->|"2. Renderiza Home + WebP (/images/opt/)"| LCP["First Paint / LCP (~572 ms, CLS 0)"]
    LCP -->|"3a. Rota /aircraft ou /seats"| ThreeChunk["Lazy Chunk: three (A380/B777 Procedural)"]
    LCP -->|"3b. Clique Exportar PDF"| PdfChunk["Dynamic Import: jspdf Sob Demanda"]
```

---

## 33. Apêndice Técnico E — Tracing no Cliente HTTP, Timeout Componível e Boot Anti-Flash

### 33.1 Script Síncrono Anti-Flash Pré-Hidratação ([`index.html`](index.html))
Executado de forma síncrona dentro de `<head>` antes de qualquer módulo ES ou folha de estilos pintar na tela, eliminando *flash* claro/escuro (FOUC) e ajustando scrollbars/controles nativos via `color-scheme`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="color-scheme" content="light dark" />
<script>
  (function () {
    try {
      var pref = localStorage.getItem('skybook_theme');
      var dark =
        pref === 'dark' ||
        ((!pref || pref === 'system') &&
          window.matchMedia &&
          window.matchMedia('(prefers-color-scheme: dark)').matches);
      var mode = dark ? 'dark' : 'light';
      document.documentElement.dataset.theme = mode;
      document.documentElement.style.colorScheme = mode;
    } catch (e) {}
  })();
</script>
```

### 33.2 W3C `traceparent` e AbortController Componível sem Vazamentos ([`src/core/api/httpClient.ts`](src/core/api/httpClient.ts))
Toda chamada REST gera automaticamente um header W3C Trace Context e combina o sinal de cancelamento do TanStack Query com um timeout rígido de 15 segundos, limpando timers e listeners deterministicamente ao finalizar:

```ts
const DEFAULT_TIMEOUT_MS = 15_000;

function buildTraceparent(): string {
  return `00-${randomHex(16)}-${randomHex(8)}-01`;
}

function composeAbortController(
  externalSignal?: AbortSignal,
  timeoutMs = DEFAULT_TIMEOUT_MS
): { controller: AbortController; cleanup: () => void; didTimeout: () => boolean } {
  const controller = new AbortController();
  let timedOut = false;

  const timer = globalThis.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  return {
    controller,
    didTimeout: () => timedOut,
    cleanup: () => {
      globalThis.clearTimeout(timer);
      externalSignal?.removeEventListener('abort', onExternalAbort);
    },
  };
}
```

### 33.3 Contrato de Classificação de Erros (`ApiClientError`)
| Condição HTTP / Rede | `ApiClientError.code` | Comportamento no Cliente |
|---|---|---|
| Timeout (> 15s) | `REQUEST_TIMEOUT` | Exibe mensagem recuperável sem travar a interface |
| Offline / falha DNS | `NETWORK_ERROR` | Ativa modo *preview* gracioso em descoberta, busca e cabine |
| `401 Unauthorized` | `UNAUTHORIZED` | Limpa `authStore` e redireciona via `RequireAuth` preservando `from` |
| `400` / `422` Validação | `VALIDATION_ERROR` | Mapeia `fieldErrors` diretamente nos campos React Hook Form |
| `409 Conflict` | `CONFLICT` | Revalida mapa de assentos e notifica via toast acessível |
| `429 Too Many Requests` | `RATE_LIMITED` | Exibe aviso de espera alinhado ao `Retry-After` do backend |

---

## 34. Apêndice Técnico F — Tokens do Design System (`tokens.ts`) e Pipeline WebP Headless

### 34.1 Escala Real de Tokens ([`src/shared/theme/tokens.ts`](src/shared/theme/tokens.ts))
| Grupo de Tokens | Valores Reais no Código | Uso Arquitetural |
|---|---|---|
| **Fonte Display** | `'Fraunces', Georgia, serif` | Narrativas do Hero, manchetes de destinos e títulos editoriais |
| **Fonte UI** | `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif` | Formulários, filtros, cards, botões e textos de interface |
| **Fonte Monoespaçada** | `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` | Códigos IATA, horários, assentos, PNR e hashes `SKYBOOK-V2` |
| **Paleta Clara Base** | `paper: #FAF8F4`, `sand: #F1ECE3`, `navyDeep: #0E1B2A`, `inkPrimary: #101B29` | Superfícies arquitetônicas quentes com contraste WCAG AA |
| **Escala de Raios** | `xs: 4px`, `sm: 6px`, `md: 10px`, `lg: 16px`, `pill: 9999px` | Geometria coerente entre badges, cards, inputs e drawers |
| **Espaçamento & Container** | `sectionY: clamp(4rem, 7vw, 6.5rem)`, `containerMax: 1320px` | Ritmo vertical fluido de dobráveis 344px a ultrawide 2560px |
| **Camadas Z-Index** | `base: 1`, `sticky: 40`, `overlay: 90`, `drawer: 120`, `modal: 200`, `toast: 300` | Zero colisões de empilhamento entre navbar, drawers, modais e toasts |
| **Curvas de Movimento** | `fast: 140ms`, `base: 220ms`, `editorial: 650ms`, `easeOut: cubic-bezier(0.22, 1, 0.36, 1)` | Transições serenas respeitando `prefers-reduced-motion` |

### 34.2 Pipeline WebP via Chromium Headless ([`scripts/optimize-images.mjs`](scripts/optimize-images.mjs))
Em vez de introduzir dependências nativas C++ pesadas (como `sharp` / `libvips`) em ambientes multiplataforma Windows/Linux, o Skybook converte toda a fotografia editorial para variantes responsivas `640w` (qualidade `0.78`) e `1280w` (qualidade `0.82`) usando o encoder nativo `<canvas>` do Chromium headless:

```mermaid
flowchart LR
    Src["public/images/*.jpg (Originais Editoriais)"] -->|"npm run optimize:images"| Chrome["Chromium Headless Canvas (Suavização Alta Qualidade)"]
    Chrome -->|"qualidade 0.78"| W640["public/images/opt/*-640.webp (Mobile & Dobráveis)"]
    Chrome -->|"qualidade 0.82"| W1280["public/images/opt/*-1280.webp (Desktop & Ultrawide: 3.85 MB total)"]
    W1280 -->|"npm run check:arch"| Budget["Gate de Orçamento <= 5.5 MB (PASS)"]
```

### 34.3 Estratégia de Breakpoints & Hardware 2026
| Faixa / Dispositivo | Adaptação de Layout | Alvo Playwright Verificado |
|---|---|---|
| **Dobrável Fechado (`<= 360px`)** | Padding compacto, grids 1 coluna, pílulas quebráveis, `viewport-fit=cover` | `344 × 882` (**0px overflow**) |
| **Mobile Padrão (`361px–640px`)** | Formulário empilhado, menu drawer, controles táteis no deck 2D | `390 × 844` (**0px overflow**) |
| **Dobrável Aberto / Tablet (`641px–1024px`)** | Cards em 2 colunas, inspetor de cabine adaptativo, topbar compacta | `717 × 512` (**0px overflow**) |
| **Desktop (`1025px–1920px`)** | Hero full-bleed, container editorial 1320px, palco 3D + inspetor lado a lado | `1440 × 900` (**0px overflow**) |
| **Ultrawide (`> 1920px`)** | Grid de leitura centralizado em `1320px` com Hero atmosférico full-bleed | `2560 × 1080` (**0px overflow**) |

---

## 35. Apêndice Técnico G — Lógica do Gate de Orçamentos ([`scripts/check-budgets.mjs`](scripts/check-budgets.mjs))

Pipeline exato de inspeção estática e de artefatos executado em toda verificação local e build de CI:

```js
const MAX_LINES_PER_FILE = 500;
const MAX_ENTRY_GZIP_KB = 120;
const MAX_1280W_TOTAL_MB = 5.5;

// 1. Percorre todos os arquivos .ts / .tsx em src/
//    - Rejeita qualquer arquivo com >= 500 linhas
//    - Rejeita qualquer escape explícito de tipo: /(\bas\s+any\b|:\s*any\b)/
// 2. Comprime dist/assets/index-*.js em memória via node:zlib
//    - Rejeita se entryGzipKb > 120 KB (verificado atual: 84.83 KB)
// 3. Soma todos os arquivos public/images/opt/*-1280.webp
//    - Rejeita se webp1280Mb > 5.5 MB (verificado atual: 3.85 MB)
```

### Como a Governança do Frontend Espelha o ArchUnit do Backend
Assim como o Skybook Backend impõe 14 regras hexagonais via **ArchUnit**, o Skybook Frontend impõe disciplina estrutural mecanicamente via `check-budgets.mjs` + TypeScript `strict: true` + `catalogAndI18n.contract.test.ts`:
1. **Zero God Components:** Obriga decomposição em hooks, helpers e módulos `*.styles.ts` antes de qualquer arquivo encostar em 500 linhas.
2. **Zero Erosão Silenciosa de Tipos:** Impede atalhos `as any` / `: any` em DTOs de API ou utilitários 3D.
3. **Zero Regressão de Bundle:** Detecta imediatamente importações ávidas acidentais de `three` ou `jspdf` no chunk principal.
4. **Zero Traduções Quebradas:** Garante 100% de paridade recursiva de chaves e placeholders EN / PT-BR em toda release.

---

## 36. Apêndice Técnico H — Checklist de Produção e Operação

| Item de Verificação | Comando / Artefato | Status Verificado |
|---|---|---|
| **Compilação TypeScript Strict** | `npm run typecheck` (`tsc --noEmit`) | **PASS (0 erros)** |
| **Build de Produção & Code-Splitting** | `npm run build` (`2.593` módulos, chunks `three` & `pdf`) | **PASS** |
| **Orçamentos Arquiteturais & Mídia** | `npm run check:arch` (`142` arquivos, `0 >= 500L`, `0 any`, `84.83 KB` gzip, `3.85 MB` WebP) | **PASS** |
| **Suíte Unitária, Contrato, Caixa Branca & Preta** | `npm test` (`32/32` suítes, `69/69` testes) | **PASS** |
| **E2E Multi-Viewport & Dobráveis** | `npm run test:e2e` (`1440`, `2560`, `390`, `344`, `717`, `0px` overflow, `CLS 0`) | **PASS** |
| **Container Edge Nginx Hardened** | `Dockerfile` + `nginx.conf` (4 headers defensivos + proxy SSE + `HEALTHCHECK`) | **VERIFICADO** |
| **Varredura de Segurança & Dependências** | GitHub Actions CI + Trivy filesystem scan | **CONFIGURADO** |


---

## 37. Apêndice Técnico I — Máquina de Estados do Fluxo de Reserva e Pipeline CI/CD

### 37.1 Máquina de Estados de Hold de Assentos e Checkout no Cliente
```mermaid
stateDiagram-v2
    [*] --> Explorando : Descobre 16 Hubs / Busca Voos
    Explorando --> InspecionandoCabine : Abre Cutaway 3D ou Deck 2D Acessivel
    InspecionandoCabine --> AssentosEmHold : POST /seats/hold (SSE ao Vivo + Cronometro 10m)
    AssentosEmHold --> InspecionandoCabine : Liberacao Manual ou Hold Expirado
    AssentosEmHold --> PreenchendoManifesto : RequireAuth + Zod 1..6 Passageiros + Rituais
    PreenchendoManifesto --> AguardandoPagamento : POST /reservations (Tarifa Autoritativa)
    AguardandoPagamento --> Confirmado : POST /payments (Idempotency-Key -> SUCCEEDED)
    AguardandoPagamento --> AguardandoPagamento : Pagamento Recusado (Hold Preservado)
    Confirmado --> CarteiraPronta : Cartoes SKYBOOK-V2 + .ics + jsPDF Sob Demanda
```

### 37.2 Pipeline Automatizado de Qualidade (`.github/workflows/ci.yml`)
```mermaid
flowchart LR
    PR["Push / PR"] --> TSC["npm run typecheck (0 erros)"]
    TSC --> VIT["npm test (32 suites / 69 testes)"]
    VIT --> BLD["npm run build (2.593 modulos)"]
    BLD --> ARCH["npm run check:arch (0 >=500L, 0 any, 84.83 KB gzip)"]
    ARCH --> PW["npm run test:e2e (Playwright webServer, 5 viewports)"]
    PW --> TRIVY["Trivy Security Scan"]
```

### 37.3 Garantias de Integridade do Catálogo e Localização
- Cada um dos **16 hubs globais** conta com metadados bilíngues estruturados, fotografia WebP responsiva (`640w` e `1280w`), coordenadas interativas no `GlobalRouteMap` e atalho direto para busca de voos.
- Tanto as narrativas do `Hero` quanto os guias de cidade são resolvidos em tempo real via `useLocalizedCatalog.ts` sem recarregar a página, validados recursivamente por `catalogAndI18n.contract.test.ts`.
