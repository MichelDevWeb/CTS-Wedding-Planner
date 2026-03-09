# Project Implementation Plan — CTS Wedding Planner

## Overview

This document outlines the detailed implementation plan for CTS Wedding Planner across three phases. Each phase includes specific tasks, file structures, database changes, and acceptance criteria.

---

## Phase 1 — Foundation & Authentication (Week 1)

### 1.1 Project Initialization

**Tasks:**
1. Initialize Vite + React + TypeScript project
2. Install and configure React Router v7
3. Install and configure TailwindCSS v4
4. Install and configure shadcn/ui component library
5. Set up project folder structure
6. Configure path aliases in `tsconfig.json` and `vite.config.ts`
7. Set up ESLint + Prettier
8. Create `.env` with Supabase credentials (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
9. Deploy initial build

**Project Structure:**
```
/
├── src/
│   ├── main.tsx                       # Entry point (renders <App />)
│   ├── router.tsx                     # React Router v7 config (all routes)
│   ├── globals.css                    # Themed CSS variables (OKLCH)
│   ├── hooks/
│   │   └── use-auth.tsx               # AuthProvider context + useAuth hook
│   ├── components/
│   │   └── auth-guard.tsx             # Redirects unauthenticated users
│   ├── layouts/
│   │   ├── auth-layout.tsx            # Auth pages (login, register, etc.)
│   │   ├── dashboard-layout.tsx       # Dashboard with sidebar
│   │   └── public-layout.tsx          # Landing, invitation view
│   ├── pages/                         # All page components
│   │   ├── auth/
│   │   │   ├── login.tsx
│   │   │   ├── register.tsx
│   │   │   ├── forgot-password.tsx
│   │   │   ├── verify-email.tsx
│   │   │   ├── reset-password.tsx
│   │   │   └── auth-callback.tsx      # OAuth + email confirm + recovery
│   │   ├── dashboard.tsx
│   │   ├── onboarding.tsx
│   │   ├── profile.tsx
│   │   ├── checklist.tsx
│   │   ├── budget.tsx
│   │   ├── guests.tsx
│   │   ├── vendors.tsx
│   │   ├── my-vendors.tsx
│   │   ├── invitations.tsx
│   │   ├── invitation-templates.tsx
│   │   ├── invitation-editor.tsx
│   │   └── landing.tsx
│   └── lib/
│       └── api/                       # Supabase client API layer
│           ├── auth.ts
│           ├── wedding-profile.ts
│           ├── checklist.ts
│           ├── budget.ts
│           ├── guests.ts
│           ├── vendors.ts
│           └── invitations.ts
├── components/                        # Shared UI components
│   ├── ui/                            # shadcn/ui components
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── sidebar.tsx
│   │   └── onboarding-guard.tsx
│   ├── auth/
│   │   └── oauth-buttons.tsx
│   ├── dashboard/
│   ├── checklist/
│   ├── budget/
│   ├── guests/
│   ├── vendors/
│   └── invitations/
├── lib/
│   ├── supabase/
│   │   └── client.ts                  # Supabase browser client singleton
│   ├── validators/                    # Zod schemas per domain
│   │   ├── auth.ts
│   │   ├── wedding-profile.ts
│   │   ├── checklist.ts
│   │   ├── budget.ts
│   │   ├── guest.ts
│   │   ├── vendor.ts
│   │   └── invitation.ts
│   └── utils.ts                       # cn() and shared utilities
├── stores/
│   ├── wedding-store.ts               # Zustand wedding profile store
│   └── invitation-store.ts            # Zustand invitation editor store
├── types/
│   └── index.ts                       # Global TypeScript types
├── supabase/
│   ├── migrations/
│   │   ├── 00001_initial_schema.sql   # Database schema
│   │   └── 00002_rls_policies.sql     # Row Level Security
│   └── seed.sql                       # Seed data
├── index.html                         # Vite HTML entry
├── vite.config.ts
├── tsconfig.json
├── package.json
└── .env
```

### 1.2 Supabase & Database Setup

**Tasks:**
1. Create Supabase project
2. Write SQL migration with full schema
3. Implement RLS policies for every table
4. Create seed data (checklist templates, budget categories, vendor categories)
5. Set up Supabase Auth providers (email, Google, Facebook)

**Database Tables (Phase 1):**
- `users` — Extended user profile (synced from Supabase Auth)
- `wedding_profiles` — Couple's wedding details
- `checklist_categories` — Template categories (12+ months, 9–12 months, etc.)
- `checklist_items` — Default checklist items (50+)
- `user_checklist_items` — User's personalized checklist
- `budget_categories` — Default budget categories with percentages
- `budget_items` — User's budget line items
- `guests` — Guest list entries
- `seating_tables` — Table assignments
- `vendor_categories` — Vendor types
- `vendors` — Vendor directory entries
- `user_saved_vendors` — User's saved/booked vendors
- `invitation_templates` — Pre-built templates
- `user_invitations` — User's custom invitations
- `rsvp_responses` — Guest RSVP submissions
- `ai_conversations` — Chat threads (Phase 4)
- `ai_messages` — Chat messages (Phase 4)
- `blog_posts` — CMS content (Phase 5)

### 1.3 Authentication Implementation

**Tasks:**
1. Create Supabase client singleton (`lib/supabase/client.ts`)
2. Build `AuthProvider` context with `useAuth` hook (`src/hooks/use-auth.tsx`)
3. Build `AuthGuard` component for route protection (`src/components/auth-guard.tsx`)
4. Build login page with email/password form
5. Build register page with validation
6. Add Google OAuth and Facebook OAuth buttons
7. Implement forgot password flow
8. Build auth callback handler for OAuth redirects
9. Implement automatic user profile creation on first login (database trigger)

**Acceptance Criteria:**
- [x] User can register with email/password
- [x] User can login with email/password
- [x] User can login with Google/Facebook OAuth
- [x] User can reset password via email
- [x] Unauthenticated users are redirected to /login
- [x] Authenticated users are redirected away from /login

### 1.4 Wedding Profile & Dashboard

**Tasks:**
1. Build onboarding flow (multi-step form):
   - Step 1: Partner names
   - Step 2: Wedding date
   - Step 3: Estimated guest count + budget
   - Step 4: Venue preference + wedding style
2. Build dashboard homepage with:
   - Wedding countdown timer
   - Checklist progress overview
   - Budget summary
   - Quick action buttons
3. Build profile edit page

**Acceptance Criteria:**
- [x] New users see onboarding flow on first login
- [x] Dashboard shows countdown to wedding date
- [x] Dashboard shows checklist and budget progress
- [x] User can edit wedding profile at any time

---

## Phase 2 — Wedding Planning Tools (Weeks 2–4)

### 2.1 Wedding Checklist

**New Files:**
```
src/pages/checklist.tsx          # Checklist page component

components/checklist/
├── checklist-overview.tsx       # All categories with progress
├── checklist-category.tsx       # Single category card
├── checklist-item.tsx           # Individual task item
├── add-task-dialog.tsx          # Add custom task modal
└── checklist-progress.tsx       # Progress bars

src/lib/api/checklist.ts         # Supabase client API functions
lib/validators/checklist.ts      # Zod schemas for checklist
```

**Tasks:**
1. Render pre-populated checklist from seed data (50+ tasks across 6 timeline categories)
2. Implement task completion toggle (Supabase client mutation)
3. Add custom task creation with due date
4. Build progress bars per category and overall
5. Implement due date tracking and overdue indicators
6. Add search/filter functionality

**Acceptance Criteria:**
- [ ] 50+ pre-populated tasks shown by timeline category
- [ ] User can mark tasks as complete/incomplete
- [ ] User can add custom tasks with due dates
- [ ] Progress is shown per category and overall
- [ ] Overdue tasks are visually highlighted

### 2.2 Budget Tracker

**New Files:**
```
src/pages/budget.tsx             # Budget page component

components/budget/
├── budget-overview.tsx          # Total budget summary
├── budget-category.tsx          # Category with items
├── budget-item-form.tsx         # Add/edit budget item
├── budget-chart.tsx             # Pie chart + bar chart
└── budget-export.tsx            # PDF export button

src/lib/api/budget.ts            # Supabase client API functions
lib/validators/budget.ts         # Zod schemas for budget
```

**Tasks:**
1. Set total wedding budget (from onboarding or editable)
2. Display pre-defined categories with suggested percentages
3. Add/edit budget items with estimated vs actual cost
4. Track payment status per item (unpaid / deposit / fully paid)
5. Build visual charts (pie + bar) using recharts or chart.js
6. Implement PDF export of budget summary

**Acceptance Criteria:**
- [ ] User can set and modify total budget
- [ ] Pre-defined categories with suggested % shown
- [ ] User can add items with estimated and actual costs
- [ ] Payment status tracking per item
- [ ] Visual pie chart and bar chart display
- [ ] Budget summary exportable as PDF

### 2.3 Guest List Manager

**New Files:**
```
src/pages/guests.tsx             # Guest list page component

components/guests/
├── guest-list-table.tsx         # Data table with sorting/filtering
├── guest-form.tsx               # Add/edit guest form
├── guest-import.tsx             # CSV import component
├── guest-stats.tsx              # RSVP statistics
├── seating-chart.tsx            # Drag-and-drop seating
└── seating-table.tsx            # Individual table component

src/lib/api/guests.ts            # Supabase client API functions
lib/validators/guest.ts          # Zod schemas for guests
```

**Tasks:**
1. Build guest list data table with sorting, filtering, search
2. Add/edit guest form (name, email, phone, group, plus-one, dietary, RSVP status)
3. CSV import functionality
4. Guest statistics dashboard (total, confirmed, declined, pending)
5. Seating chart with drag-and-drop table builder
6. Table capacity management

**Acceptance Criteria:**
- [ ] Full CRUD on guest entries
- [ ] CSV import working with validation
- [ ] RSVP status tracking (yes/no/pending)
- [ ] Guest statistics displayed
- [ ] Drag-and-drop seating chart functional

### 2.4 Vendor Directory & Management

**New Files:**
```
src/pages/vendors.tsx            # Vendor directory page component
src/pages/my-vendors.tsx         # User's saved vendors page

components/vendors/
├── vendor-card.tsx              # Vendor listing card
├── vendor-filters.tsx           # Category, location, price filter
├── vendor-detail.tsx            # Full vendor profile
├── saved-vendor-form.tsx        # Add custom vendor
└── vendor-stats.tsx             # Vendor management overview

src/lib/api/vendors.ts           # Supabase client API functions
lib/validators/vendor.ts         # Zod schemas for vendors
```

**Tasks:**
1. Browse vendor directory by category (venue, photo, catering, etc.)
2. Filter by location, price range, rating
3. Vendor detail page with full info
4. Save/bookmark vendors to wedding profile
5. "My Vendors" section with custom vendor entry
6. Track contract status and payment schedule per vendor

**Acceptance Criteria:**
- [ ] Vendor directory with category browsing
- [ ] Filters working (category, price, location)
- [ ] Vendor detail pages accessible
- [ ] Save/unsave vendors
- [ ] Custom vendor entry with contract tracking

---

## Phase 3 — Digital Wedding Invitation Builder (Weeks 5–7)

### 3.1 Invitation Templates

**New Files:**
```
src/pages/invitations.tsx              # My invitations list
src/pages/invitation-templates.tsx     # Browse templates
src/pages/invitation-editor.tsx        # Invitation editor (route: /invitations/editor/:id)
```

**Tasks:**
1. Create template gallery with 20+ templates
2. Template categorization (classic, minimalist, floral, modern, Vietnamese)
3. Template preview modal
4. Filter by style, color, layout

### 3.2 Invitation Editor

**New Files:**
```
components/invitations/
├── editor/
│   ├── invitation-canvas.tsx     # Main canvas (Fabric.js)
│   ├── toolbar.tsx               # Editor toolbar
│   ├── element-panel.tsx         # Add elements panel
│   ├── properties-panel.tsx      # Selected element properties
│   ├── font-picker.tsx           # Google Fonts selector
│   ├── color-picker.tsx          # Color palette tool
│   ├── image-upload.tsx          # Image/photo upload
│   └── page-manager.tsx          # Multi-page navigation
├── templates/
│   ├── template-card.tsx         # Template gallery card
│   └── template-filter.tsx       # Filter controls
├── sharing/
│   ├── share-dialog.tsx          # Share options modal
│   ├── qr-code.tsx               # QR code generator
│   └── social-share.tsx          # Social media buttons
└── rsvp/
    ├── rsvp-form.tsx             # Public RSVP form
    └── rsvp-list.tsx             # Dashboard RSVP list

stores/invitation-store.ts        # Zustand store for editor state
lib/validators/invitation.ts      # Zod schemas
```

**Tasks:**
1. Integrate Fabric.js or React-Konva canvas editor
2. Implement drag-and-drop elements (text, image, decorative, QR)
3. Font picker with Google Fonts
4. Color palette customizer
5. Image upload (couple photo, custom background)
6. Event detail fields (venue, date, time, dress code, RSVP deadline)
7. Multi-page support (invitation + schedule + RSVP card)
8. Auto-save to Supabase every 30 seconds via Zustand
9. Mobile and desktop preview toggle

### 3.3 Invitation Sharing

**Tasks:**
1. Generate unique slug per invitation
2. Build public invitation page with full-screen display
3. Optional background music integration
4. Social sharing (Facebook, Zalo, Messenger, WhatsApp, copy link)
5. QR code generation for print
6. Open Graph meta tags for link previews
7. Email blast to guest list via Resend

### 3.4 Online RSVP

**Tasks:**
1. Public RSVP form (no login required)
2. Collect: name, attendance, plus-one, dietary, message
3. Real-time RSVP updates on dashboard (Supabase Realtime)
4. Auto-sync RSVP with guest list manager
5. RSVP statistics and response list

**Acceptance Criteria:**
- [ ] Template gallery with 20+ templates
- [ ] Canvas editor with drag-and-drop elements
- [ ] Font and color customization
- [ ] Image upload working
- [ ] Multi-page invitation support
- [ ] Auto-save every 30 seconds
- [ ] Public shareable URL generated
- [ ] QR code and social sharing working
- [ ] RSVP form collecting responses
- [ ] Real-time RSVP updates on dashboard

---

## Implementation Notes

### Data Access Pattern
- All CRUD operations use the **Supabase JS Client** (PostgREST) via functions in `src/lib/api/`
- **TanStack Query** wraps Supabase calls for caching, background refetching, and optimistic updates
- Realtime data (RSVP) uses Supabase Realtime subscriptions
- RLS policies enforce per-user data isolation at the database level

### Routing
- All routes are defined in `src/router.tsx` using React Router v7
- Layouts (`AuthLayout`, `DashboardLayout`, `PublicLayout`) wrap groups of routes
- `AuthGuard` component checks auth state and redirects unauthenticated users to `/login`
- Auth pages redirect authenticated users away to `/dashboard`

### State Management
- **Zustand**: Invitation editor state, UI preferences
- **TanStack Query**: All server data (checklist, budget, guests, vendors)
- **React state**: Form state (managed by React Hook Form)

### Error Handling
- API functions return data directly or throw errors caught by TanStack Query
- Client-side error boundaries for graceful failure
- Toast notifications for user feedback (sonner)

### Build & Dev
- `npm run dev` — Vite dev server with HMR
- `npm run build` — TypeScript check (`tsc -b`) + Vite production build
- `npm run preview` — Serve production build locally
- Environment variables prefixed with `VITE_` are exposed to the client

### File Upload
- Invitation images → Supabase Storage bucket `invitations`
- Couple photos → Supabase Storage bucket `profiles`
- Vendor images → Supabase Storage bucket `vendors`
- CSV imports → Parse client-side, validate, then batch insert
