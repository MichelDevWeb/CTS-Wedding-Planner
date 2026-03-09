# Wedding Planner Web Application â€” Requirements

## Overview

A modern, elegant web application that helps couples plan their wedding efficiently, create digital invitations, manage guests, coordinate vendors, and receive AI-powered planning assistance â€” all in one place.

---

## Tech Stack

### Core
- **Framework**: Next.js 15 (App Router) + TypeScript
- **Styling**: TailwindCSS v4 + shadcn/ui
- **Database ORM**: DrizzleORM
- **Database & Auth & Storage**: Supabase (PostgreSQL + Auth + Storage + Realtime)
- **Deployment**: Vercel

### Recommended Additions
- **State Management**: Zustand (lightweight client state)
- **Server State / Data Fetching**: TanStack Query v5
- **Form Handling**: React Hook Form + Zod (schema validation)
- **Email Service**: Resend (transactional emails for invitations, notifications)
- **AI Integration**: Vercel AI SDK + OpenAI GPT-4o (chatbot/agent)
- **Invitation Builder**: Fabric.js or React-Konva (canvas-based card editor)
- **Rich Text Editor**: TipTap (for invitation content editing)
- **Date/Time**: date-fns
- **File Upload**: UploadThing or Supabase Storage with presigned URLs
- **Analytics**: Vercel Analytics + PostHog
- **Error Monitoring**: Sentry
- **Maps Integration**: Google Maps API / Mapbox (venue finder)
- **Social Sharing**: Open Graph meta tags + Web Share API
- **Payment (optional Phase 5)**: Stripe (premium plans)
- **Testing**: Vitest + Playwright (E2E)
- **CI/CD**: GitHub Actions + Vercel Preview Deployments

---

## Project Structure

```
/
â”œâ”€â”€ app/                        # Next.js App Router pages
â”‚   â”œâ”€â”€ (public)/               # Public-facing pages
â”‚   â”œâ”€â”€ (auth)/                 # Auth pages (login, register)
â”‚   â”œâ”€â”€ (dashboard)/            # Authenticated user dashboard
â”‚   â”œâ”€â”€ (admin)/                # Admin panel
â”‚   â””â”€â”€ api/                    # API routes (AI chat, webhooks, etc.)
â”œâ”€â”€ components/                 # Shared UI components
â”œâ”€â”€ lib/                        # Utilities, db client, auth helpers
â”œâ”€â”€ db/                         # DrizzleORM schemas & migrations
â”œâ”€â”€ hooks/                      # Custom React hooks
â”œâ”€â”€ stores/                     # Zustand stores
â”œâ”€â”€ types/                      # Global TypeScript types
â””â”€â”€ public/                     # Static assets
```

---

## Phase 1 â€” Foundation & Authentication (MVP Core)

**Goal**: Set up the project, auth system, and core wedding profile.

### 1.1 Project Setup
- Initialize Next.js 15 with App Router and TypeScript
- Configure TailwindCSS v4 + shadcn/ui component library
- Set up Supabase project (Auth, Database, Storage)
- Configure DrizzleORM with Supabase PostgreSQL connection
- Configure environment variables and deploy to Vercel

### 1.2 Authentication
- User registration and login via Supabase Auth (email/password)
- OAuth login: Google, Facebook
- Password reset via email (Resend)
- Protected routes with middleware

### 1.3 Wedding Profile
- Onboarding flow: Couple names, wedding date, estimated guest count, budget, venue preference, wedding style (classic, rustic, modern, garden, etc.)
- Dashboard homepage showing: days until wedding countdown, checklist progress, budget overview, quick actions
- Edit wedding profile at any time

### 1.4 Database Schema (Initial)
```
users, wedding_profiles, checklist_categories, checklist_items,
budget_categories, budget_items, vendors, guests
```

### Deliverable
- Working auth flow + dashboard homepage with wedding profile

---

## Phase 2 â€” Wedding Planning Tools

**Goal**: Core planning features â€” checklist, budget tracker, guest list, vendor management.

### 2.1 Wedding Checklist
- Pre-populated master checklist with 50+ tasks categorized by timeline:
  - 12+ months before: Venue, guest list draft, budget setting
  - 9â€“12 months: Photographer, caterer, officiant
  - 6â€“9 months: Dress/attire, invitations, honeymoon
  - 3â€“6 months: Menu tasting, decor, seating chart
  - 1â€“3 months: Final headcount, rehearsal dinner, beauty trials
  - 1 week before: Confirm all vendors, payment finalization
- Mark tasks complete, add custom tasks, set due dates
- Progress bar per category and overall
- Email/in-app reminders for upcoming deadlines

### 2.2 Budget Tracker
- Set total wedding budget
- Pre-defined budget categories with suggested percentages (venue ~30%, catering ~25%, photography ~10%, etc.)
- Add actual vs. estimated cost per item
- Track payment status: unpaid / deposit paid / fully paid
- Visual breakdown: pie chart + bar chart
- Export budget summary as PDF

### 2.3 Guest List Manager
- Add guests with: name, email, phone, group (family/friend/colleague), plus-one, dietary restrictions, RSVP status
- Import guests from CSV
- Track RSVP responses (yes/no/pending)
- Seating chart drag-and-drop builder (table-based)
- Guest statistics: total invited, confirmed, declined, pending

### 2.4 Vendor Directory & Management
- Browse curated vendor directory by category: venue, photography, catering, florist, music/DJ, makeup, cake, transportation, honeymoon travel
- Filter by location, price range, rating
- Save favorites to wedding profile
- My Vendors section: add custom vendors with contact, contract status, payment schedule, notes
- Vendor rating and review after wedding

### Deliverable
- Fully functional planning dashboard with checklist, budget, guests, and vendor tools

---

## Phase 3 â€” Digital Wedding Invitation Builder

**Goal**: Allow couples to create, customize, and share beautiful digital invitations.

### 3.1 Invitation Templates
- 20+ professionally designed templates categorized by style (classic, minimalist, floral, modern, destination, cultural Vietnamese)
- Template preview before selection
- Template filtering by color palette, style, layout

### 3.2 Invitation Editor
- Canvas-based editor (Fabric.js / React-Konva) with:
  - Drag-and-drop elements: text blocks, images, decorative elements, QR code
  - Font picker (Google Fonts integration)
  - Color palette customizer
  - Upload custom background image or couple photo
  - Add event details: venue, date, time, dress code, RSVP deadline
  - Multiple pages support (invitation + schedule + RSVP card)
- Real-time preview on mobile and desktop

### 3.3 Invitation Sharing
- Generate unique shareable URL per invitation (e.g., `/invite/[slug]`)
- Public invitation page with full-screen display, background music option
- Social sharing buttons: Facebook, Zalo, Messenger, WhatsApp, copy link
- QR code generation for offline sharing (print/display)
- Open Graph meta tags for rich link previews on social media
- Email invitation blast to guest list via Resend

### 3.4 Online RSVP
- Embedded RSVP form on invitation page (no login required for guests)
- Guest submits: name, attendance (yes/no), plus-one, dietary restriction, message
- Couple sees all RSVP responses in real-time on dashboard
- Auto-sync RSVP with guest list manager

### Deliverable
- Live invitation builder with sharing and RSVP collection

---

## Phase 4 â€” AI Wedding Assistant

**Goal**: Intelligent chatbot to guide couples through planning and answer wedding-related questions.

### 4.1 AI Chatbot Interface
- Floating chat widget on all dashboard pages
- Dedicated full-page chat view accessible from sidebar
- Persistent conversation history per user (stored in Supabase)
- Streaming responses via Vercel AI SDK

### 4.2 AI Capabilities
- **Planning guidance**: Answer questions about wedding timeline, etiquette, traditions (Vietnamese & international)
- **Vendor recommendations**: Suggest venue, photographer, studio, restaurant based on budget and location (Báº¿n CÃ¡t, HCMC area as default context)
- **Budget advice**: Analyze user's budget allocation and suggest optimizations
- **Checklist assistance**: Answer "What should I do 6 months before my wedding?"
- **Script & vows help**: Suggest wedding vow drafts, MC scripts, thank-you speech templates
- **Invitation copywriting**: Help craft invitation wording in Vietnamese and English
- **Context-aware**: AI reads the user's wedding profile (date, budget, location) to give personalized answers

### 4.3 AI Tools / Function Calling
- `get_checklist_status()` â€” fetch current checklist completion
- `get_budget_summary()` â€” fetch budget overview
- `search_vendors(category, location, budget)` â€” search vendor database
- `get_guest_count()` â€” fetch guest list stats
- `suggest_timeline(wedding_date)` â€” generate personalized timeline

### 4.4 Prompt System
- System prompt includes: user's wedding profile, current date, Vietnamese cultural context, vendor database summary
- Supports follow-up questions in the same thread
- Language: Vietnamese primary, English supported

### Deliverable
- AI chatbot integrated into dashboard with context-aware planning assistance

---

## Phase 5 â€” Admin Panel

**Goal**: Back-office management for platform operators.

### 5.1 Admin Authentication
- Separate admin role in Supabase (role-based access control)
- Admin login page at `/admin`

### 5.2 Dashboard Overview
- Total users, active wedding profiles, invitations created, RSVP count
- User growth chart (weekly/monthly)
- Most-used features analytics

### 5.3 Content Management (CRUD)
- **Checklist Templates**: Add/edit/delete checklist items and categories
- **Budget Categories**: Manage default budget categories and suggested percentages
- **Vendor Directory**: Add/edit/delete vendors, approve user-submitted vendors, manage categories and tags
- **Invitation Templates**: Upload/edit/delete invitation templates, manage template metadata
- **Blog / Tips Articles**: Rich text editor for wedding planning tips and guides

### 5.4 User Management
- View all users, filter by status, subscription plan
- Suspend / reactivate user accounts
- View individual user wedding profile

### 5.5 AI Knowledge Base Management
- Add/edit curated vendor information for AI context
- Manage FAQ dataset for AI fine-tuning
- Monitor AI chat logs (anonymized) for quality review

### Deliverable
- Fully functional admin panel with CRUD for all major content categories

---

## Phase 6 â€” Monetization & Growth (Post-MVP)

**Goal**: Introduce premium features and growth mechanisms.

### 6.1 Subscription Plans
| Feature | Free | Premium (VNÄ 199k/mo) |
|---|---|---|
| Checklist | Basic (30 tasks) | Full (50+ tasks + custom) |
| Budget tracker | Yes | Yes + PDF export |
| Guest list | Up to 50 | Unlimited |
| Invitations | 1 template | 20+ templates + custom upload |
| AI chat | 20 msgs/month | Unlimited |
| Vendor directory | Browse only | Save + contact vendors |
| Storage | 100MB | 2GB |

- Stripe payment integration (VNÄ pricing via MoMo / VNPAY in future)

### 6.2 Vendor Partnership Program
- Vendors can claim and upgrade their listing (paid featured placement)
- Vendor dashboard: manage profile, respond to inquiries, view analytics

### 6.3 Wedding Website Builder (Mini)
- Couple can publish a public wedding website (e.g., `weddingapp.vn/[couplename]`) with: love story, photo gallery, event schedule, registry link, RSVP

### 6.4 Push Notifications
- Web Push via Supabase Realtime + service worker
- Reminders for upcoming checklist deadlines
- New RSVP notification

---

## Non-Functional Requirements

### Performance
- Lighthouse score â‰¥ 90 (Performance, Accessibility, SEO)
- Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- API response time < 500ms (p95)

### Security
- Supabase Row Level Security (RLS) on all tables
- Input validation with Zod on all API routes
- CSRF protection via Next.js built-in mechanisms
- Rate limiting on AI chat endpoint (Upstash Redis)
- Environment variables managed via Vercel

### Accessibility
- WCAG 2.1 AA compliance
- Full keyboard navigation
- Screen reader support

### Internationalisation
- Primary language: Vietnamese
- Secondary language: English
- i18n via `next-intl`

### SEO
- Dynamic OG images for invitation sharing pages
- Sitemap generation
- Structured data (JSON-LD) for vendor listings

---

## Database Schema Overview

```sql
-- Core
users (id, email, name, avatar_url, role, created_at)
wedding_profiles (id, user_id, partner1_name, partner2_name, wedding_date, venue, budget_total, guest_count_estimate, style, slug)

-- Planning
checklist_categories (id, name, timeline_months, icon, order)
checklist_items (id, category_id, title, description, is_default, order)
user_checklist_items (id, user_id, checklist_item_id, is_completed, due_date, note)

-- Budget
budget_categories (id, name, suggested_percentage, icon)
budget_items (id, user_id, category_id, name, estimated_cost, actual_cost, payment_status, vendor_id)

-- Guests
guests (id, user_id, name, email, phone, group_tag, plus_one, dietary, rsvp_status, table_id, created_at)
seating_tables (id, user_id, name, capacity, position_x, position_y)

-- Invitations
invitation_templates (id, name, category, thumbnail_url, canvas_json, is_premium, order)
user_invitations (id, user_id, template_id, slug, canvas_json, is_published, view_count, created_at)
rsvp_responses (id, invitation_id, guest_name, attending, plus_one, dietary, message, created_at)

-- Vendors
vendor_categories (id, name, icon, order)
vendors (id, category_id, name, description, location, price_range, contact_email, contact_phone, website, rating, is_featured, is_verified)
user_saved_vendors (id, user_id, vendor_id, notes, contract_status, payment_schedule)

-- AI
ai_conversations (id, user_id, title, created_at)
ai_messages (id, conversation_id, role, content, created_at)

-- CMS
blog_posts (id, title, slug, content, cover_image, author_id, status, published_at)
```

---

## Cursor Development Notes

- Use **Next.js App Router** with Server Components by default; use Client Components only when needed (interactivity, hooks)
- Use **Server Actions** for form mutations instead of dedicated API routes where possible
- All database access goes through **DrizzleORM** â€” never call Supabase client directly for DB queries
- Use **Supabase Auth** for session management with `@supabase/ssr` package
- Implement **RLS policies** for every table before building features
- Use `zod` schemas in shared `/lib/validators/` folder and reuse across frontend and backend
- Store reusable AI prompts in `/lib/ai/prompts/` as template strings
- Invitation editor state should be managed with Zustand and auto-saved to Supabase every 30 seconds
- Use `next/image` for all images with proper `sizes` and `priority` attributes
- Use `React.Suspense` + skeleton loaders for all async data sections

---

## Milestones Summary

| Phase | Features | Est. Duration |
|---|---|---|
| Phase 1 | Setup, Auth, Wedding Profile | 1 week |
| Phase 2 | Checklist, Budget, Guests, Vendors | 2â€“3 weeks |
| Phase 3 | Invitation Builder + Sharing + RSVP | 2â€“3 weeks |
| Phase 4 | AI Wedding Assistant | 1â€“2 weeks |
| Phase 5 | Admin Panel | 1 week |
| Phase 6 | Monetization & Growth | 2â€“3 weeks |

**Total MVP (Phase 1â€“4)**: ~7â€“9 weeks
**Full Product (Phase 1â€“6)**: ~10â€“13 weeks