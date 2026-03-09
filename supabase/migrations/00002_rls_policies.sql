-- ============================================================
-- CTS Wedding Planner — Row Level Security Policies
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.checklist_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.checklist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_checklist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.budget_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.budget_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seating_tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_saved_vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitation_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvp_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- USERS
-- ============================================================

CREATE POLICY "users_select_own"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "users_update_own"
  ON public.users FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "users_admin_all"
  ON public.users FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================================
-- WEDDING PROFILES
-- ============================================================

CREATE POLICY "wedding_profiles_select_own"
  ON public.wedding_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "wedding_profiles_insert_own"
  ON public.wedding_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "wedding_profiles_update_own"
  ON public.wedding_profiles FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "wedding_profiles_delete_own"
  ON public.wedding_profiles FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- CHECKLIST (templates are public-readable)
-- ============================================================

CREATE POLICY "checklist_categories_select_all"
  ON public.checklist_categories FOR SELECT
  USING (TRUE);

CREATE POLICY "checklist_categories_admin_manage"
  ON public.checklist_categories FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "checklist_items_select_all"
  ON public.checklist_items FOR SELECT
  USING (TRUE);

CREATE POLICY "checklist_items_admin_manage"
  ON public.checklist_items FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "user_checklist_items_select_own"
  ON public.user_checklist_items FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "user_checklist_items_insert_own"
  ON public.user_checklist_items FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "user_checklist_items_update_own"
  ON public.user_checklist_items FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "user_checklist_items_delete_own"
  ON public.user_checklist_items FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- BUDGET (categories are public-readable)
-- ============================================================

CREATE POLICY "budget_categories_select_all"
  ON public.budget_categories FOR SELECT
  USING (TRUE);

CREATE POLICY "budget_categories_admin_manage"
  ON public.budget_categories FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "budget_items_select_own"
  ON public.budget_items FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "budget_items_insert_own"
  ON public.budget_items FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "budget_items_update_own"
  ON public.budget_items FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "budget_items_delete_own"
  ON public.budget_items FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- GUESTS & SEATING
-- ============================================================

CREATE POLICY "guests_select_own"
  ON public.guests FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "guests_insert_own"
  ON public.guests FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "guests_update_own"
  ON public.guests FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "guests_delete_own"
  ON public.guests FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "seating_tables_select_own"
  ON public.seating_tables FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "seating_tables_insert_own"
  ON public.seating_tables FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "seating_tables_update_own"
  ON public.seating_tables FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "seating_tables_delete_own"
  ON public.seating_tables FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- VENDORS (directory is public-readable)
-- ============================================================

CREATE POLICY "vendor_categories_select_all"
  ON public.vendor_categories FOR SELECT
  USING (TRUE);

CREATE POLICY "vendor_categories_admin_manage"
  ON public.vendor_categories FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "vendors_select_all"
  ON public.vendors FOR SELECT
  USING (TRUE);

CREATE POLICY "vendors_admin_manage"
  ON public.vendors FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "user_saved_vendors_select_own"
  ON public.user_saved_vendors FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "user_saved_vendors_insert_own"
  ON public.user_saved_vendors FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "user_saved_vendors_update_own"
  ON public.user_saved_vendors FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "user_saved_vendors_delete_own"
  ON public.user_saved_vendors FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- INVITATIONS (templates public, published invitations public)
-- ============================================================

CREATE POLICY "invitation_templates_select_all"
  ON public.invitation_templates FOR SELECT
  USING (TRUE);

CREATE POLICY "invitation_templates_admin_manage"
  ON public.invitation_templates FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "user_invitations_select_own"
  ON public.user_invitations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "user_invitations_select_published"
  ON public.user_invitations FOR SELECT
  USING (status = 'published');

CREATE POLICY "user_invitations_insert_own"
  ON public.user_invitations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "user_invitations_update_own"
  ON public.user_invitations FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "user_invitations_delete_own"
  ON public.user_invitations FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "rsvp_responses_select_by_invitation_owner"
  ON public.rsvp_responses FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.user_invitations
      WHERE user_invitations.id = rsvp_responses.invitation_id
      AND user_invitations.user_id = auth.uid()
    )
  );

CREATE POLICY "rsvp_responses_insert_public"
  ON public.rsvp_responses FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.user_invitations
      WHERE user_invitations.id = invitation_id
      AND user_invitations.status = 'published'
    )
  );

-- ============================================================
-- AI (user owns their conversations)
-- ============================================================

CREATE POLICY "ai_conversations_select_own"
  ON public.ai_conversations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "ai_conversations_insert_own"
  ON public.ai_conversations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "ai_conversations_update_own"
  ON public.ai_conversations FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "ai_conversations_delete_own"
  ON public.ai_conversations FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "ai_messages_select_own"
  ON public.ai_messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.ai_conversations
      WHERE ai_conversations.id = ai_messages.conversation_id
      AND ai_conversations.user_id = auth.uid()
    )
  );

CREATE POLICY "ai_messages_insert_own"
  ON public.ai_messages FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.ai_conversations
      WHERE ai_conversations.id = conversation_id
      AND ai_conversations.user_id = auth.uid()
    )
  );

-- ============================================================
-- BLOG (published posts are public)
-- ============================================================

CREATE POLICY "blog_posts_select_published"
  ON public.blog_posts FOR SELECT
  USING (status = 'published');

CREATE POLICY "blog_posts_admin_manage"
  ON public.blog_posts FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
    )
  );
