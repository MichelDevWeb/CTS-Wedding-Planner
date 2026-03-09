-- ============================================================
-- CTS Wedding Planner — Seed Data
-- ============================================================

-- ============================================================
-- CHECKLIST CATEGORIES (by timeline)
-- ============================================================

INSERT INTO public.checklist_categories (id, name, description, timeline_months, icon, sort_order) VALUES
  ('a1000000-0000-0000-0000-000000000001', '12+ Months Before', 'Early planning essentials', 12, 'calendar-clock', 1),
  ('a1000000-0000-0000-0000-000000000002', '9–12 Months Before', 'Book key vendors and services', 9, 'users', 2),
  ('a1000000-0000-0000-0000-000000000003', '6–9 Months Before', 'Attire, invitations, and travel', 6, 'shirt', 3),
  ('a1000000-0000-0000-0000-000000000004', '3–6 Months Before', 'Details and decorations', 3, 'palette', 4),
  ('a1000000-0000-0000-0000-000000000005', '1–3 Months Before', 'Final preparations', 1, 'check-circle', 5),
  ('a1000000-0000-0000-0000-000000000006', '1 Week Before', 'Last-minute confirmations', 0, 'alert-circle', 6);

-- ============================================================
-- CHECKLIST ITEMS (50+ default tasks)
-- ============================================================

-- 12+ Months Before
INSERT INTO public.checklist_items (category_id, title, description, sort_order) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'Set your wedding budget', 'Determine total budget and how it will be funded', 1),
  ('a1000000-0000-0000-0000-000000000001', 'Create a guest list draft', 'Make an initial list of everyone you want to invite', 2),
  ('a1000000-0000-0000-0000-000000000001', 'Choose your wedding date', 'Pick 2-3 preferred dates considering season and availability', 3),
  ('a1000000-0000-0000-0000-000000000001', 'Research and book venue', 'Visit venues, compare pricing, and secure your top choice', 4),
  ('a1000000-0000-0000-0000-000000000001', 'Choose your wedding style/theme', 'Decide on the overall aesthetic and color palette', 5),
  ('a1000000-0000-0000-0000-000000000001', 'Start researching vendors', 'Begin looking at photographers, caterers, and other vendors', 6),
  ('a1000000-0000-0000-0000-000000000001', 'Choose your wedding party', 'Ask bridesmaids, groomsmen, and other attendants', 7),
  ('a1000000-0000-0000-0000-000000000001', 'Purchase wedding insurance', 'Protect your investment with event insurance', 8),
  ('a1000000-0000-0000-0000-000000000001', 'Start engagement photos', 'Book a photographer for engagement session', 9);

-- 9–12 Months Before
INSERT INTO public.checklist_items (category_id, title, description, sort_order) VALUES
  ('a1000000-0000-0000-0000-000000000002', 'Book photographer/videographer', 'Review portfolios and book your preferred team', 1),
  ('a1000000-0000-0000-0000-000000000002', 'Book caterer or plan menu', 'Select catering company and initial menu options', 2),
  ('a1000000-0000-0000-0000-000000000002', 'Book officiant', 'Find and secure your ceremony officiant', 3),
  ('a1000000-0000-0000-0000-000000000002', 'Book florist', 'Choose your floral designer and discuss arrangements', 4),
  ('a1000000-0000-0000-0000-000000000002', 'Book music/entertainment', 'Hire a DJ, band, or other entertainment', 5),
  ('a1000000-0000-0000-0000-000000000002', 'Book wedding planner/coordinator', 'Hire professional help if desired', 6),
  ('a1000000-0000-0000-0000-000000000002', 'Start planning honeymoon', 'Research destinations and start booking', 7),
  ('a1000000-0000-0000-0000-000000000002', 'Register for gifts', 'Create your wedding registry', 8),
  ('a1000000-0000-0000-0000-000000000002', 'Book transportation', 'Arrange transportation for the wedding day', 9);

-- 6–9 Months Before
INSERT INTO public.checklist_items (category_id, title, description, sort_order) VALUES
  ('a1000000-0000-0000-0000-000000000003', 'Shop for wedding dress/attire', 'Begin shopping for wedding outfits (allow time for alterations)', 1),
  ('a1000000-0000-0000-0000-000000000003', 'Order wedding invitations', 'Design and order your wedding invitations', 2),
  ('a1000000-0000-0000-0000-000000000003', 'Plan ceremony details', 'Write vows, choose readings, plan ceremony order', 3),
  ('a1000000-0000-0000-0000-000000000003', 'Book hotel room blocks', 'Reserve hotel blocks for out-of-town guests', 4),
  ('a1000000-0000-0000-0000-000000000003', 'Book honeymoon travel', 'Finalize and book your honeymoon trip', 5),
  ('a1000000-0000-0000-0000-000000000003', 'Choose wedding cake', 'Schedule tastings and select your cake designer', 6),
  ('a1000000-0000-0000-0000-000000000003', 'Plan rehearsal dinner', 'Choose venue and menu for rehearsal dinner', 7),
  ('a1000000-0000-0000-0000-000000000003', 'Order wedding rings', 'Select and order wedding bands', 8),
  ('a1000000-0000-0000-0000-000000000003', 'Start DIY projects', 'Begin any handmade decorations or favors', 9);

-- 3–6 Months Before
INSERT INTO public.checklist_items (category_id, title, description, sort_order) VALUES
  ('a1000000-0000-0000-0000-000000000004', 'Send out invitations', 'Mail or send digital invitations to all guests', 1),
  ('a1000000-0000-0000-0000-000000000004', 'Schedule menu tasting', 'Finalize menu with caterer through tasting session', 2),
  ('a1000000-0000-0000-0000-000000000004', 'Plan wedding decorations', 'Finalize centerpieces, lighting, and decor details', 3),
  ('a1000000-0000-0000-0000-000000000004', 'Book hair and makeup', 'Schedule hair and makeup trials and book for the day', 4),
  ('a1000000-0000-0000-0000-000000000004', 'Order wedding favors', 'Choose and order guest favors', 5),
  ('a1000000-0000-0000-0000-000000000004', 'Plan seating chart', 'Start organizing guest seating arrangements', 6),
  ('a1000000-0000-0000-0000-000000000004', 'Finalize ceremony music', 'Choose songs for processional, recessional, etc.', 7),
  ('a1000000-0000-0000-0000-000000000004', 'Arrange groomsmen attire', 'Order or rent suits/tuxedos for groomsmen', 8),
  ('a1000000-0000-0000-0000-000000000004', 'Update passport if needed', 'Ensure travel documents are ready for honeymoon', 9),
  ('a1000000-0000-0000-0000-000000000004', 'Purchase gifts for wedding party', 'Buy thank-you gifts for bridesmaids and groomsmen', 10);

-- 1–3 Months Before
INSERT INTO public.checklist_items (category_id, title, description, sort_order) VALUES
  ('a1000000-0000-0000-0000-000000000005', 'Get final headcount', 'Collect all RSVP responses and finalize numbers', 1),
  ('a1000000-0000-0000-0000-000000000005', 'Finalize seating chart', 'Complete table assignments based on RSVPs', 2),
  ('a1000000-0000-0000-0000-000000000005', 'Final dress fitting', 'Complete final alterations and pick up dress', 3),
  ('a1000000-0000-0000-0000-000000000005', 'Confirm all vendor details', 'Send timeline and logistics to all vendors', 4),
  ('a1000000-0000-0000-0000-000000000005', 'Hair and makeup trial', 'Do a trial run of your wedding day look', 5),
  ('a1000000-0000-0000-0000-000000000005', 'Get marriage license', 'Apply for and obtain your marriage license', 6),
  ('a1000000-0000-0000-0000-000000000005', 'Write thank-you speech', 'Prepare reception speeches and toasts', 7),
  ('a1000000-0000-0000-0000-000000000005', 'Plan rehearsal dinner details', 'Finalize rehearsal dinner arrangements', 8),
  ('a1000000-0000-0000-0000-000000000005', 'Break in wedding shoes', 'Wear your wedding shoes around the house', 9),
  ('a1000000-0000-0000-0000-000000000005', 'Create a day-of timeline', 'Plan minute-by-minute schedule for wedding day', 10);

-- 1 Week Before
INSERT INTO public.checklist_items (category_id, title, description, sort_order) VALUES
  ('a1000000-0000-0000-0000-000000000006', 'Confirm all vendor arrivals', 'Call each vendor to confirm time and location', 1),
  ('a1000000-0000-0000-0000-000000000006', 'Final payment to vendors', 'Make remaining payments and prepare tips', 2),
  ('a1000000-0000-0000-0000-000000000006', 'Pack for honeymoon', 'Pack bags and confirm travel reservations', 3),
  ('a1000000-0000-0000-0000-000000000006', 'Attend wedding rehearsal', 'Run through the ceremony with wedding party', 4),
  ('a1000000-0000-0000-0000-000000000006', 'Prepare emergency kit', 'Pack a kit with sewing supplies, pain relief, etc.', 5),
  ('a1000000-0000-0000-0000-000000000006', 'Delegate day-of tasks', 'Assign specific tasks to trusted people', 6),
  ('a1000000-0000-0000-0000-000000000006', 'Deliver welcome bags to hotel', 'Drop off guest welcome bags at the hotel', 7),
  ('a1000000-0000-0000-0000-000000000006', 'Charge all devices', 'Ensure phones, cameras, and other devices are charged', 8);

-- ============================================================
-- BUDGET CATEGORIES
-- ============================================================

INSERT INTO public.budget_categories (id, name, suggested_percentage, icon, sort_order) VALUES
  ('b1000000-0000-0000-0000-000000000001', 'Venue & Rentals', 30.00, 'building', 1),
  ('b1000000-0000-0000-0000-000000000002', 'Catering & Bar', 25.00, 'utensils', 2),
  ('b1000000-0000-0000-0000-000000000003', 'Photography & Video', 10.00, 'camera', 3),
  ('b1000000-0000-0000-0000-000000000004', 'Flowers & Decor', 8.00, 'flower', 4),
  ('b1000000-0000-0000-0000-000000000005', 'Music & Entertainment', 5.00, 'music', 5),
  ('b1000000-0000-0000-0000-000000000006', 'Attire & Beauty', 5.00, 'shirt', 6),
  ('b1000000-0000-0000-0000-000000000007', 'Stationery & Invitations', 3.00, 'mail', 7),
  ('b1000000-0000-0000-0000-000000000008', 'Wedding Cake & Desserts', 3.00, 'cake', 8),
  ('b1000000-0000-0000-0000-000000000009', 'Transportation', 2.00, 'car', 9),
  ('b1000000-0000-0000-0000-000000000010', 'Favors & Gifts', 2.00, 'gift', 10),
  ('b1000000-0000-0000-0000-000000000011', 'Officiant & Ceremony', 2.00, 'heart', 11),
  ('b1000000-0000-0000-0000-000000000012', 'Miscellaneous', 5.00, 'more-horizontal', 12);

-- ============================================================
-- VENDOR CATEGORIES
-- ============================================================

INSERT INTO public.vendor_categories (id, name, icon, sort_order) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'Venue', 'building', 1),
  ('c1000000-0000-0000-0000-000000000002', 'Photography', 'camera', 2),
  ('c1000000-0000-0000-0000-000000000003', 'Videography', 'video', 3),
  ('c1000000-0000-0000-0000-000000000004', 'Catering', 'utensils', 4),
  ('c1000000-0000-0000-0000-000000000005', 'Florist', 'flower', 5),
  ('c1000000-0000-0000-0000-000000000006', 'Music & DJ', 'music', 6),
  ('c1000000-0000-0000-0000-000000000007', 'Wedding Cake', 'cake', 7),
  ('c1000000-0000-0000-0000-000000000008', 'Makeup & Hair', 'sparkles', 8),
  ('c1000000-0000-0000-0000-000000000009', 'Wedding Planner', 'clipboard-list', 9),
  ('c1000000-0000-0000-0000-000000000010', 'Transportation', 'car', 10),
  ('c1000000-0000-0000-0000-000000000011', 'Honeymoon Travel', 'plane', 11),
  ('c1000000-0000-0000-0000-000000000012', 'Wedding Dress & Attire', 'shirt', 12);

-- ============================================================
-- SAMPLE VENDORS (Ben Cat / HCMC area)
-- ============================================================

INSERT INTO public.vendors (category_id, name, description, location, price_range, contact_email, contact_phone, website, rating, review_count, is_featured, is_verified) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'GEM Center', 'Luxury event venue in the heart of HCMC with modern facilities and elegant ballrooms', 'District 1, HCMC', '$$$$', 'info@gemcenter.vn', '028-3823-8888', 'https://gemcenter.vn', 4.8, 120, TRUE, TRUE),
  ('c1000000-0000-0000-0000-000000000001', 'White Palace', 'Grand wedding and event venue with multiple halls and outdoor garden areas', 'Phu Nhuan, HCMC', '$$$', 'events@whitepalace.vn', '028-3997-8888', 'https://whitepalace.com.vn', 4.6, 95, TRUE, TRUE),
  ('c1000000-0000-0000-0000-000000000001', 'Metropole Wedding Center', 'Elegant wedding venue with Vietnamese-modern fusion architecture', 'Thu Dau Mot, Binh Duong', '$$', 'contact@metropolewedding.vn', '0274-382-5555', NULL, 4.5, 45, FALSE, TRUE),
  ('c1000000-0000-0000-0000-000000000002', 'TuArt Wedding Studio', 'Premium wedding photography studio with 15+ years of experience', 'District 3, HCMC', '$$$', 'booking@tuartwedding.vn', '0903-123-456', 'https://tuartwedding.vn', 4.9, 200, TRUE, TRUE),
  ('c1000000-0000-0000-0000-000000000002', 'Nhat Ky Studio', 'Artistic wedding photography with natural and candid style', 'District 7, HCMC', '$$', 'info@nhatkystudio.vn', '0909-234-567', 'https://nhatkystudio.vn', 4.7, 150, FALSE, TRUE),
  ('c1000000-0000-0000-0000-000000000004', 'Hai Thuy Catering', 'Professional catering service specializing in Vietnamese wedding banquets', 'Binh Thanh, HCMC', '$$', 'order@haithuycatering.vn', '028-3512-6789', 'https://haithuycatering.vn', 4.6, 85, TRUE, TRUE),
  ('c1000000-0000-0000-0000-000000000005', 'Dalat Hasfarm', 'Premium flower arrangements and wedding floral design', 'District 1, HCMC', '$$$', 'wedding@dalathasfarm.vn', '028-3822-4455', 'https://dalathasfarm.com', 4.8, 110, TRUE, TRUE),
  ('c1000000-0000-0000-0000-000000000006', 'DJ Minh Tri', 'Professional wedding DJ and MC with bilingual services (Vietnamese/English)', 'District 2, HCMC', '$$', 'booking@djminhtri.vn', '0912-345-678', NULL, 4.5, 60, FALSE, TRUE),
  ('c1000000-0000-0000-0000-000000000007', 'ABC Bakery Wedding', 'Custom wedding cakes with unique designs and premium ingredients', 'District 1, HCMC', '$$', 'wedding@abcbakery.vn', '028-3838-6868', 'https://abcbakery.vn', 4.7, 90, TRUE, TRUE),
  ('c1000000-0000-0000-0000-000000000008', 'Tina Le Bridal Makeup', 'Celebrity bridal makeup artist with natural and elegant style', 'District 3, HCMC', '$$$', 'booking@tinalemakeup.vn', '0908-456-789', 'https://tinalemakeup.vn', 4.9, 175, TRUE, TRUE);

-- ============================================================
-- INVITATION TEMPLATES
-- ============================================================

INSERT INTO public.invitation_templates (id, name, category, thumbnail_url, canvas_json, is_premium, sort_order) VALUES
  ('d1000000-0000-0000-0000-000000000001', 'Classic Elegance', 'classic', '/templates/classic-elegance.jpg', '{"version":"1.0","pages":[{"background":"#FFFBF5","elements":[]}]}', FALSE, 1),
  ('d1000000-0000-0000-0000-000000000002', 'Floral Garden', 'floral', '/templates/floral-garden.jpg', '{"version":"1.0","pages":[{"background":"#F8F5F0","elements":[]}]}', FALSE, 2),
  ('d1000000-0000-0000-0000-000000000003', 'Modern Minimalist', 'minimalist', '/templates/modern-minimalist.jpg', '{"version":"1.0","pages":[{"background":"#FFFFFF","elements":[]}]}', FALSE, 3),
  ('d1000000-0000-0000-0000-000000000004', 'Rustic Charm', 'rustic', '/templates/rustic-charm.jpg', '{"version":"1.0","pages":[{"background":"#F5EDE4","elements":[]}]}', FALSE, 4),
  ('d1000000-0000-0000-0000-000000000005', 'Vietnamese Traditional', 'vietnamese', '/templates/vietnamese-traditional.jpg', '{"version":"1.0","pages":[{"background":"#FFF0E0","elements":[]}]}', FALSE, 5),
  ('d1000000-0000-0000-0000-000000000006', 'Tropical Paradise', 'destination', '/templates/tropical-paradise.jpg', '{"version":"1.0","pages":[{"background":"#E8F5E9","elements":[]}]}', FALSE, 6),
  ('d1000000-0000-0000-0000-000000000007', 'Golden Luxury', 'classic', '/templates/golden-luxury.jpg', '{"version":"1.0","pages":[{"background":"#FFF8E7","elements":[]}]}', TRUE, 7),
  ('d1000000-0000-0000-0000-000000000008', 'Watercolor Dreams', 'floral', '/templates/watercolor-dreams.jpg', '{"version":"1.0","pages":[{"background":"#F0F4FF","elements":[]}]}', TRUE, 8),
  ('d1000000-0000-0000-0000-000000000009', 'Bohemian Spirit', 'bohemian', '/templates/bohemian-spirit.jpg', '{"version":"1.0","pages":[{"background":"#FDF5E6","elements":[]}]}', TRUE, 9),
  ('d1000000-0000-0000-0000-000000000010', 'Cherry Blossom', 'floral', '/templates/cherry-blossom.jpg', '{"version":"1.0","pages":[{"background":"#FFF0F5","elements":[]}]}', TRUE, 10);
