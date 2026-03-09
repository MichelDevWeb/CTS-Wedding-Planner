# Business Project Overview — CTS Wedding Planner

## 1. Project Vision

CTS Wedding Planner is a modern, all-in-one web platform that empowers Vietnamese couples to plan their dream wedding digitally — from budgeting and guest management to creating beautiful digital invitations and receiving AI-powered planning guidance.

## 2. Business Objectives

| Objective | Description | Success Metric |
|---|---|---|
| User Acquisition | Attract engaged couples in Vietnam (primarily HCMC & Ben Cat area) | 1,000 registered users in first 6 months |
| Engagement | Provide tools couples use weekly throughout their planning journey | 60% weekly active rate among registered users |
| Monetization | Convert free users to premium subscriptions | 10% conversion rate to premium plan |
| Vendor Partnerships | Build a curated vendor marketplace for HCMC/Southern VN | 100+ verified vendors in first year |
| Brand Authority | Become the go-to digital wedding planning tool for Vietnamese couples | Top 3 SEO ranking for "wedding planner Vietnam" |

## 3. Target Audience

### Primary Users
- **Engaged couples** aged 22–35 in Vietnam (especially HCMC, Binh Duong, and surrounding provinces)
- Tech-savvy, prefer digital tools over physical notebooks
- Want bilingual support (Vietnamese primary, English secondary)

### Secondary Users
- **Wedding vendors** seeking digital presence and customer acquisition
- **Family members & guests** who interact with invitations and RSVP

## 4. Market Analysis

### Problem Statement
Vietnamese couples face fragmented wedding planning — spreadsheets for budgets, Zalo groups for guest coordination, separate apps for invitations, and no centralized AI guidance. Existing international tools (The Knot, Zola) lack Vietnamese cultural context.

### Solution Positioning
CTS Wedding Planner is the first Vietnamese-first wedding platform combining:
- Planning tools (checklist, budget, guests, vendors)
- Digital invitation builder with cultural Vietnamese templates
- AI assistant with Vietnamese wedding tradition knowledge
- Bilingual (VI/EN) experience

### Competitive Landscape

| Competitor | Strengths | Gaps CTS Fills |
|---|---|---|
| The Knot / Zola | Mature features, large vendor network | No Vietnamese language, culture, or vendor support |
| WeddingWire | International reach | No digital invitation builder, no AI |
| Manual (Zalo, Excel) | Familiar | No integration, no automation, error-prone |
| Vietnamese wedding sites | Local vendor listings | No planning tools, no AI, outdated UX |

## 5. Revenue Model

### Phase 1–4 (MVP): Free
- Full access to core features to build user base

### Phase 5+: Freemium
| Plan | Price | Features |
|---|---|---|
| Free | VND 0 | Basic checklist (30 tasks), 50 guests, 1 invitation template, 20 AI msgs/month |
| Premium | VND 199k/month | Full checklist, unlimited guests, 20+ templates, unlimited AI, PDF export, 2GB storage |
| Vendor Pro | VND 499k/month | Featured listing, analytics dashboard, lead management |

### Additional Revenue Streams
- Featured vendor placements (paid promotion)
- Premium invitation template packs (one-time purchase)
- Wedding website hosting (included in premium)

## 6. Project Scope

### In Scope (Phase 1–3)
- User authentication (email, Google, Facebook)
- Wedding profile and onboarding
- Planning dashboard (checklist, budget, guests, vendors)
- Digital invitation builder with templates
- Online RSVP collection
- Supabase database with RLS security

### Deferred (Phase 4–6)
- AI wedding assistant chatbot
- Admin panel with CMS
- Stripe payment integration
- Vendor partnership program
- Push notifications
- Wedding website builder

## 7. Project Timeline

| Phase | Scope | Duration | Status |
|---|---|---|---|
| Phase 1 | Foundation, Auth, Wedding Profile | 1 week | Planned |
| Phase 2 | Checklist, Budget, Guests, Vendors | 2–3 weeks | Planned |
| Phase 3 | Invitation Builder, Sharing, RSVP | 2–3 weeks | Planned |
| Phase 4 | AI Wedding Assistant | 1–2 weeks | Backlog |
| Phase 5 | Admin Panel | 1 week | Backlog |
| Phase 6 | Monetization & Growth | 2–3 weeks | Backlog |

**MVP Target**: Phase 1–3 complete in ~5–7 weeks

## 8. Key Stakeholders

| Role | Responsibility |
|---|---|
| Product Owner | Feature prioritization, business requirements |
| Frontend Developer | UI/UX implementation with React + TailwindCSS |
| Full-Stack Developer | Supabase integration, API layer, data access |
| Designer | Invitation templates, UI design system |
| QA | Testing, accessibility compliance |

## 9. Risk Assessment

| Risk | Impact | Mitigation |
|---|---|---|
| Low initial adoption | High | SEO optimization, social sharing features, referral program |
| Supabase scaling limits | Medium | Monitor usage, plan for Supabase Pro tier |
| AI cost overrun | Medium | Rate limiting, caching common responses, usage tiers |
| Vendor onboarding slow | Medium | Seed with curated data, offer free listings initially |
| Cultural content accuracy | High | Partner with Vietnamese wedding planners for content review |

## 10. Success Criteria

- [ ] All Phase 1–3 features deployed and functional
- [ ] Lighthouse score >= 90 on all pages
- [ ] WCAG 2.1 AA accessibility compliance
- [ ] Sub-500ms API response times (p95)
- [ ] Zero critical security vulnerabilities
- [ ] Bilingual support (Vietnamese + English)
