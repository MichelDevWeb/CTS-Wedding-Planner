# Business Solution Architecture — CTS Wedding Planner

## 1. Solution Overview

CTS Wedding Planner is built as a modern single-page application (SPA) using Vite + React with React Router v7 and Supabase as the backend-as-a-service platform. The architecture prioritizes fast client-side navigation, real-time data synchronization, and a modular component system for rapid feature development.

## 2. Technology Architecture

### 2.1 Frontend Layer

```
┌──────────────────────────────────────────────────────┐
│              Vite + React (SPA)                       │
│  ┌──────────────┐  ┌──────────────┐                   │
│  │ React Router │  │ Page         │                   │
│  │ v7 (routing) │  │ Components   │                   │
│  └──────┬───────┘  └──────┬───────┘                   │
│         │                 │                            │
│  ┌──────▼─────────────────▼──────────────────────────┐│
│  │              Shared Libraries                      ││
│  │  Zod Validators │ Zustand Stores │ TanStack Query  ││
│  └────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────┘
```

| Technology | Purpose |
|---|---|
| Vite | Build tool with HMR for fast development |
| React | UI library (client-side SPA) |
| React Router v7 | Client-side routing with layouts and guards |
| TypeScript | Type safety across the entire codebase |
| TailwindCSS v4 | Utility-first styling |
| shadcn/ui | Accessible, customizable UI component library |
| Zustand | Lightweight client-side state management |
| TanStack Query v5 | Server state management, caching, background refetching |
| React Hook Form + Zod | Form handling with schema-first validation |
| date-fns | Date manipulation and formatting |

### 2.2 Backend Layer (Supabase)

```
┌──────────────────────────────────────────────────────┐
│                     Supabase Platform                 │
│  ┌──────────────┐  ┌──────────┐  ┌────────────────┐  │
│  │ Auth         │  │ Database │  │ Storage        │  │
│  │ (email,OAuth)│  │ (Postgres)│ │ (files,images) │  │
│  └──────────────┘  └──────────┘  └────────────────┘  │
│  ┌──────────────┐  ┌──────────┐  ┌────────────────┐  │
│  │ Realtime     │  │ Edge     │  │ Row Level      │  │
│  │ (WebSocket)  │  │ Functions│  │ Security (RLS) │  │
│  └──────────────┘  └──────────┘  └────────────────┘  │
└──────────────────────────────────────────────────────┘
```

| Service | Purpose |
|---|---|
| Supabase Auth | User registration, login (email/password, Google, Facebook) |
| Supabase PostgreSQL | Primary database accessed via Supabase JS Client (PostgREST) |
| Supabase Storage | Image uploads (couple photos, invitation assets) |
| Supabase Realtime | Live RSVP updates, invitation view counts |
| Row Level Security | Per-user data isolation at the database level |

### 2.3 Data Access Layer

```
Page Components
      │
      ▼
  TanStack Query (caching, refetching)
      │
      ▼
  API Functions (src/lib/api/)       ← Data-access functions per entity
      │
      ▼
  Supabase JS Client (PostgREST)    ← Singleton (lib/supabase/client.ts)
      │
      ▼
  Supabase PostgreSQL (with RLS enforced)
```

**Architecture principles:**
- All database operations go through the Supabase JS Client (PostgREST API)
- Supabase client handles Auth, Database, Storage, and Realtime subscriptions
- API functions organized in `src/lib/api/` (one file per entity: auth, wedding-profile, checklist, budget, guests, vendors, invitations)
- TanStack Query wraps API functions for caching, background refetching, and optimistic updates
- Auth context (`src/hooks/use-auth.tsx`) provides `useAuth()` hook with current user/session
- `AuthGuard` component protects dashboard routes client-side
- RLS policies enforce per-user data isolation at the database level
- Migrations managed via Supabase CLI (`supabase migration`)

### 2.4 External Integrations

| Service | Use Case | Phase |
|---|---|---|
| Resend | Transactional emails (password reset, invitation blast) | Phase 1 |
| Google Fonts API | Font picker in invitation editor | Phase 3 |
| Fabric.js / React-Konva | Canvas-based invitation editor | Phase 3 |
| Vercel AI SDK + OpenAI | AI wedding assistant chatbot | Phase 4 |
| Stripe | Premium subscription payments | Phase 6 |
| Google Maps / Mapbox | Venue finder for vendors | Phase 2 |

## 3. Data Architecture

### 3.1 Domain Model

```
User (1) ──── (1) WeddingProfile
  │
  ├── (N) ChecklistItems (via UserChecklistItems)
  ├── (N) BudgetItems
  ├── (N) Guests
  │       └── (N) SeatingTables
  ├── (N) UserInvitations
  │       └── (N) RSVPResponses
  ├── (N) SavedVendors
  └── (N) AIConversations
            └── (N) AIMessages
```

### 3.2 Data Security Model

Every table implements Row Level Security (RLS):

| Policy | Rule |
|---|---|
| SELECT | User can only read their own data (`auth.uid() = user_id`) |
| INSERT | User can only insert data with their own user_id |
| UPDATE | User can only update their own data |
| DELETE | User can only delete their own data |
| Admin | Admin role bypasses RLS for management operations |
| Public | RSVP responses and published invitations are publicly readable |

### 3.3 Data Flow Patterns

**Client-Side Data Fetching**
```
Page Component renders
  → TanStack Query triggers fetch
  → API function calls Supabase JS Client
  → PostgREST query (with RLS via session token)
  → Data cached and rendered
```

**Client Mutations**
```
Form Submit (Client)
  → Zod validation
  → TanStack Query mutation → API function → Supabase client
  → Cache invalidation (queryClient.invalidateQueries)
  → Updated UI
```

**Real-time Updates (RSVP)**
```
Guest submits RSVP (public page)
  → Supabase insert
  → Supabase Realtime broadcast
  → Dashboard subscription receives update
  → UI updates automatically
```

## 4. Authentication Architecture

### 4.1 Auth Flow

```
User visits app
  │
  ├── Not authenticated → AuthGuard redirects to /login
  │     ├── Email/Password login
  │     ├── Google OAuth
  │     └── Facebook OAuth
  │
  └── Authenticated → Access dashboard
        ├── Session managed via Supabase Auth (@supabase/supabase-js)
        ├── AuthProvider context tracks auth state via onAuthStateChange
        ├── AuthGuard component protects dashboard routes
        └── Session refreshed automatically by Supabase client
```

### 4.2 Route Protection

| Layout | Access |
|---|---|
| `PublicLayout` | Anyone (landing, invitation view, RSVP) |
| `AuthLayout` | Unauthenticated users only (login, register); redirects to /dashboard if logged in |
| `DashboardLayout` | Authenticated users only (wrapped in AuthGuard) |

## 5. Deployment Architecture

```
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│   Static     │     │  Supabase    │     │  External    │
│   Hosting    │     │              │     │  Services    │
│              │     │              │     │              │
│  Vite SPA   │────▶│  PostgreSQL  │     │  Resend      │
│  (CDN)       │     │  Auth        │     │  OpenAI      │
│              │     │  Storage     │     │  Stripe      │
│              │     │  Realtime    │     │              │
└─────────────┘     └──────────────┘     └──────────────┘
```

### Environment Configuration

| Variable | Purpose |
|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key (client-safe) |

## 6. Performance Strategy

### 6.1 Rendering Strategy

| Page Type | Strategy | Reason |
|---|---|---|
| All pages | Client-side SPA | Fast navigation, Supabase handles data |
| Invitation editor | Lazy-loaded | Heavy interactivity (canvas), reduce initial bundle |

### 6.2 Caching Strategy

- TanStack Query for client-side data caching and background refetching
- Supabase connection pooling via Supavisor
- Static assets served via CDN
- Vite optimizes and hashes assets for long-term caching

### 6.3 Bundle Optimization

- `React.lazy()` + dynamic imports for heavy components (invitation editor, charts)
- Tree-shaking unused shadcn/ui components
- Route-based code splitting via React Router lazy routes
- Lazy loading for below-the-fold content

## 7. Monitoring & Observability

| Tool | Purpose |
|---|---|
| Hosting Analytics | Core Web Vitals, page performance |
| PostHog | Product analytics, feature usage tracking |
| Sentry | Error monitoring, crash reporting |
| Supabase Dashboard | Database performance, auth metrics |

## 8. Testing Strategy

| Layer | Tool | Coverage |
|---|---|---|
| Unit Tests | Vitest | Utility functions, validators, hooks |
| Component Tests | Vitest + Testing Library | UI component behavior |
| Integration Tests | Vitest | API functions, auth flows |
| E2E Tests | Playwright | Critical user flows (auth, RSVP, invitation) |
| Accessibility | axe-core + Lighthouse | WCAG 2.1 AA compliance |

## 9. Scalability Considerations

- Supabase free tier supports ~500 concurrent connections
- Upgrade to Supabase Pro for production (dedicated compute, higher limits)
- Static SPA hosting scales horizontally via CDN
- Consider edge caching for invitation public pages (high traffic during wedding season)
- Database indexing on frequently queried columns (user_id, slug, wedding_date)
