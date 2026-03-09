# UI/UX Implementation Guide — CTS Wedding Planner

## 1. Design System

### 1.1 Color Palette

All colors are defined as CSS custom properties using OKLCH color space in `src/globals.css` and consumed via Tailwind's `var()` integration. Both light and dark themes are supported.

**Primary Colors (Light Theme):**
| Token | OKLCH | Visual | Usage |
|---|---|---|---|
| `primary` | `oklch(0.48 0.1 55)` | Warm brown | Buttons, links, active states |
| `primary-foreground` | `oklch(0.99 0.005 80)` | Warm white | Text on primary |
| `secondary` | `oklch(0.78 0.08 70)` | Gold/tan | Secondary actions, highlights, avatars |
| `secondary-foreground` | `oklch(0.15 0.01 60)` | Near black | Text on secondary |

**Neutral Colors:**
| Token | OKLCH | Usage |
|---|---|---|
| `background` | `oklch(0.99 0.005 80)` | Page background (warm white) |
| `foreground` | `oklch(0.15 0.01 60)` | Primary text |
| `muted` | `oklch(0.95 0.01 70)` | Muted backgrounds, cards |
| `muted-foreground` | `oklch(0.48 0.03 50)` | Secondary text |
| `border` | `oklch(0.91 0.015 70)` | Borders, dividers |
| `card` | `oklch(1 0 0)` | Card backgrounds |
| `accent` | `oklch(0.93 0.02 70)` | Hover/active backgrounds |

**Status Colors:**
| Token | Usage |
|---|---|
| `destructive` | Overdue, declined, delete actions |
| `chart-1` through `chart-5` | Chart data visualization |

**Sidebar Colors:**
| Token | Usage |
|---|---|
| `sidebar` | Sidebar background |
| `sidebar-foreground` | Sidebar text |
| `sidebar-primary` | Sidebar active item |
| `sidebar-accent` | Sidebar hover state |
| `sidebar-border` | Sidebar dividers |

### 1.2 Typography

| Element | Font | CSS Class | Weight |
|---|---|---|---|
| Headings (h1–h3) | Playfair Display | `font-serif` | 700 |
| Body text | Inter | `font-sans` | 400 |
| Small text | Inter | `font-sans text-sm` | 400 |
| Button text | Inter | `font-sans text-sm` | 500 |
| Caption | Inter | `font-sans text-xs` | 400 |
| Brand name | Playfair Display | `font-serif` | 700 |

Fonts are loaded via Google Fonts `<link>` tags in `index.html` and registered as CSS variables `--font-inter` and `--font-playfair` in `src/globals.css`.

### 1.3 Spacing System

Follow TailwindCSS spacing scale:
- Component padding: `p-4` (16px) to `p-6` (24px)
- Section gaps: `gap-6` (24px) to `gap-8` (32px)
- Card internal padding: `p-6`
- Button padding: `px-4 py-2`

### 1.4 Border Radius

| Element | Radius |
|---|---|
| Buttons | `rounded-lg` (8px) |
| Cards | `rounded-xl` (12px) |
| Inputs | `rounded-md` (6px) |
| Avatars | `rounded-full` |
| Modals | `rounded-2xl` (16px) |

### 1.5 Shadows

| Level | Usage | Class |
|---|---|---|
| None | Flat elements | — |
| Subtle | Cards, panels | `shadow-sm` |
| Medium | Dropdowns, popovers | `shadow-md` |
| Elevated | Modals, floating elements | `shadow-lg` |

### 1.6 Theming Approach

All components use semantic color tokens (`text-foreground`, `bg-primary`, `border-border`, etc.) instead of hardcoded color values (e.g., `text-stone-900`, `bg-amber-700`). This ensures:
- Consistent palette across all pages
- Dark mode support via `.dark` class on `<html>`
- Single source of truth in `globals.css` `:root` / `.dark` blocks

## 2. Component Library (shadcn/ui)

### 2.1 Required Components

Install these shadcn/ui components:

**Form & Input:**
- `button`, `input`, `textarea`, `select`, `checkbox`, `radio-group`
- `form` (React Hook Form integration)
- `label`, `switch`, `slider`
- `calendar`, `date-picker` (via `popover` + `calendar`)

**Layout & Navigation:**
- `card`, `tabs`, `accordion`, `separator`
- `navigation-menu`, `breadcrumb`
- `sheet` (mobile sidebar), `sidebar`
- `scroll-area`

**Feedback:**
- `dialog`, `alert-dialog`
- `toast` (sonner), `alert`
- `progress`, `skeleton`
- `badge`, `avatar`
- `tooltip`, `popover`

**Data Display:**
- `table`, `data-table` (with TanStack Table)
- `dropdown-menu`, `command` (search/command palette)
- `chart` (recharts wrapper)

### 2.2 Custom Components

**Wedding-Specific:**
- `CountdownTimer` — Animated days/hours/minutes until wedding
- `ProgressRing` — Circular progress for checklist completion
- `BudgetGauge` — Visual budget spent vs remaining
- `RSVPBadge` — Status badge (confirmed/declined/pending)
- `VendorCard` — Vendor listing with image, rating, price
- `GuestAvatar` — Guest avatar with RSVP status indicator
- `InvitationPreview` — Thumbnail preview of invitation
- `WeddingStylePicker` — Visual style selector for onboarding

## 3. Page Layouts

### 3.1 Public Layout (Landing, Invitation View)

```
┌─────────────────────────────────────────────────┐
│  Header: Logo | Features | Pricing | Login/CTA  │
├─────────────────────────────────────────────────┤
│                                                  │
│                  Page Content                    │
│                                                  │
├─────────────────────────────────────────────────┤
│  Footer: Links | Social | Copyright             │
└─────────────────────────────────────────────────┘
```

### 3.2 Auth Layout (Login, Register, Verify Email, Reset Password)

```
┌──────────────────────┬──────────────────────────┐
│                      │                           │
│   Gradient Panel     │      Auth Form            │
│   (primary→secondary │   Logo (font-serif)       │
│    with decorative   │   Title (font-serif)      │
│    circles)          │   Form Fields             │
│                      │   Submit Button           │
│   Heart icon         │   OAuth Buttons           │
│   Brand name         │   Switch Link             │
│   Tagline            │                           │
│                      │                           │
└──────────────────────┴──────────────────────────┘
```

**Auth Flow Pages:**
| Page | Route | Purpose |
|---|---|---|
| Login | `/login` | Email/password + OAuth sign in |
| Register | `/register` | Create account, redirects to verify-email |
| Verify Email | `/verify-email` | Shows after signup, instructs user to check email |
| Forgot Password | `/forgot-password` | Request password reset link |
| Reset Password | `/reset-password` | Set new password (accessed via email link) |
| Auth Callback | `/auth/callback` | Handles OAuth + email confirmation + recovery codes |

### 3.3 Dashboard Layout

```
┌────────┬────────────────────────────────────────┐
│        │  Topbar: Mobile Menu | Notifications    │
│        │         | User Avatar                   │
│        ├────────────────────────────────────────┤
│ Side   │                                        │
│ bar    │              Main Content              │
│        │                                        │
│ - Home │                                        │
│ - Check│                                        │
│ - Budget│                                       │
│ - Guest│                                        │
│ - Vendor│                                       │
│ - Invite│                                       │
│        │                                        │
│ User   │                                        │
│ Menu   │                                        │
└────────┴────────────────────────────────────────┘
```

**Mobile Dashboard:** Sidebar opens as a `Sheet` (slide-in panel) via hamburger menu.

### 3.4 Invitation Editor Layout

```
┌─────────────────────────────────────────────────┐
│  Toolbar: Undo | Redo | Save | Preview | Publish│
├──────────┬──────────────────────┬───────────────┤
│          │                      │               │
│ Elements │                      │  Properties   │
│ Panel    │    Canvas            │  Panel        │
│          │                      │               │
│ - Text   │                      │  - Font       │
│ - Image  │                      │  - Size       │
│ - Shape  │                      │  - Color      │
│ - QR     │                      │  - Position   │
│          │                      │               │
├──────────┴──────────────────────┴───────────────┤
│  Page Navigator: Page 1 | Page 2 | Page 3 | +   │
└─────────────────────────────────────────────────┘
```

## 4. Page-by-Page UI Specifications

### 4.1 Landing Page

**Sections:**
1. **Hero**: Full-width gradient background, headline "Plan Your Dream Wedding", subtext, CTA button "Get Started Free"
2. **Features Grid**: 4 cards (Checklist, Budget, Invitations, AI Assistant) with icons
3. **How It Works**: 3-step illustration (Sign Up → Plan → Celebrate)
4. **Template Showcase**: Carousel of invitation templates
5. **Testimonials**: User quotes with avatars
6. **Pricing**: Free vs Premium comparison table
7. **CTA Footer**: "Start Planning Today" with sign-up form
8. **Footer**: Links, social media, copyright

### 4.2 Dashboard Home

**Cards Grid (2x2 on desktop, stack on mobile):**
1. **Countdown Card**: Large countdown timer with wedding date
2. **Checklist Progress**: Circular progress ring + "X of Y tasks completed"
3. **Budget Overview**: Spent vs remaining with visual gauge
4. **Guest Summary**: Total invited, confirmed, pending counts

**Quick Actions Row:**
- Add Guest | Add Budget Item | Create Invitation

**Recent Activity Feed:**
- Latest RSVP responses, completed tasks, etc.

### 4.3 Checklist Page

**Layout:**
- Top: Overall progress bar with percentage
- Filter bar: All | Overdue | Upcoming | Completed
- Category accordion/tabs: each timeline category
- Each item: checkbox + title + due date + actions menu

### 4.4 Budget Page

**Layout:**
- Top: Total budget card (set/edit) with spent vs remaining
- Charts section: Pie chart (category breakdown) + Bar chart (estimated vs actual)
- Category list: Expandable categories with items
- Each item: name, estimated, actual, payment status badge, vendor link

### 4.5 Guest List Page

**Layout:**
- Top: Stats bar (Total | Confirmed | Declined | Pending)
- Action bar: Add Guest | Import CSV | Export
- Data table: sortable columns (Name, Email, Group, RSVP, Dietary, Table)
- Row actions: Edit | Delete

### 4.6 Vendor Directory

**Layout:**
- Top: Search bar + category filter pills
- Sidebar: Price range, location, rating filters
- Grid: Vendor cards with image, name, category, price, rating
- Click → Vendor detail page with full info + Save button

### 4.7 Invitation Templates Gallery

**Layout:**
- Top: Filter bar (Style, Color, Layout)
- Grid: Template thumbnails with hover preview
- Click → Preview modal with "Use This Template" CTA

### 4.8 Invitation Editor

- Full-screen layout with toolbar, canvas, and property panels
- Responsive: panels collapse on mobile with toggle buttons
- Auto-save indicator in toolbar
- Preview button opens mobile/desktop preview modal

### 4.9 Public Invitation Page

**Layout:**
- Full-screen centered invitation display
- Animated entrance (fade-in)
- Optional background music controls
- Bottom: Share buttons + RSVP CTA button
- RSVP form slides up as overlay/modal

## 5. Responsive Design

### Breakpoints

| Breakpoint | Size | Layout Changes |
|---|---|---|
| Mobile | < 640px | Single column, sheet sidebar, stacked cards |
| Tablet | 640px – 1024px | 2-column grid, collapsible sidebar |
| Desktop | > 1024px | Full layout with sidebar |

### Mobile-First Approach
- All components designed mobile-first
- Touch-friendly targets (min 44px)
- Swipe gestures for invitation pages
- Bottom sheet dialogs on mobile
- Sticky headers and floating action buttons

## 6. Animation & Motion

| Element | Animation | Library |
|---|---|---|
| Page transitions | Fade + slide | CSS transitions |
| Card hover | Scale + shadow lift | TailwindCSS |
| Countdown | Flip animation | CSS/Framer Motion |
| Progress bars | Animated fill | CSS transitions |
| Modals | Fade + scale in | shadcn/ui built-in |
| Invitation view | Fade-in sequence | Framer Motion |
| Toast notifications | Slide in from top | Sonner |

## 7. Accessibility Requirements

### WCAG 2.1 AA Compliance

- **Color contrast**: Minimum 4.5:1 for normal text, 3:1 for large text
- **Focus indicators**: Visible focus ring on all interactive elements (`ring-2 ring-primary ring-offset-2`)
- **Keyboard navigation**: All functionality accessible via keyboard
- **Screen reader**: Proper ARIA labels, roles, and live regions
- **Skip navigation**: Skip-to-content link on all pages
- **Alt text**: All images have descriptive alt text
- **Form labels**: All form inputs have associated labels
- **Error messages**: Clear, descriptive error messages linked to fields
- **Reduced motion**: Respect `prefers-reduced-motion` media query

### Semantic HTML
- Use `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>` appropriately
- Heading hierarchy (h1 → h2 → h3) without skipping levels
- Button for actions, anchor for navigation
- Lists (`<ul>`, `<ol>`) for list content

## 8. Dark Mode

- Support system preference detection via `prefers-color-scheme`
- Manual toggle in user settings
- All color tokens defined for both light and dark themes in `src/globals.css`
- Use CSS custom properties via TailwindCSS dark mode (`class` strategy on `<html>`)
- Components use semantic tokens (`text-foreground`, `bg-primary`) so dark mode works automatically

## 9. Loading States & Skeletons

Every async section must have a loading skeleton:
- Dashboard cards: Pulsing placeholder blocks
- Data tables: Skeleton rows
- Invitation editor: Canvas loading spinner
- Template gallery: Image placeholder shimmer
- Charts: Placeholder chart outline

Use `React.Suspense` with skeleton fallbacks for lazy-loaded components and async data sections.
