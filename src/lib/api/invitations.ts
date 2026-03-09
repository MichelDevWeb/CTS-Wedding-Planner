import { supabase } from "@/lib/supabase/client"

const generateSlug = (partner1: string, partner2: string) => {
  const normalize = (name: string) =>
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")

  const random = Math.random().toString(36).substring(2, 8)
  const p1 = normalize(partner1) || "partner1"
  const p2 = normalize(partner2) || "partner2"
  return `${p1}-${p2}-${random}`
}

export const getTemplates = async (category?: string) => {
  let query = supabase
    .from("invitation_templates")
    .select("*")
    .order("name")

  if (category) {
    query = query.eq("category", category)
  }

  const { data, error } = await query

  if (error) throw error
  return data ?? []
}

export const getUserInvitations = async () => {
  const { data, error } = await supabase
    .from("invitations")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) throw error
  return data ?? []
}

export const getInvitationById = async (id: string) => {
  const { data, error } = await supabase
    .from("invitations")
    .select("*")
    .eq("id", id)
    .single()

  if (error) throw error
  return data
}

export const getInvitationBySlug = async (slug: string) => {
  const { data, error } = await supabase
    .from("invitations")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error && error.code !== "PGRST116") throw error
  return data
}

export const createInvitation = async (params: {
  title: string
  templateId?: string | null
  partner1Name?: string
  partner2Name?: string
  weddingDate?: string
  venue?: string
}) => {
  let templateCanvasJson = {}
  if (params.templateId) {
    const { data: template } = await supabase
      .from("invitation_templates")
      .select("canvas_json")
      .eq("id", params.templateId)
      .single()

    if (template) {
      templateCanvasJson = template.canvas_json as Record<string, unknown>
    }
  }

  const slug = generateSlug(params.partner1Name ?? "", params.partner2Name ?? "")

  const defaultCanvasJson = {
    ...(templateCanvasJson as Record<string, unknown>),
    coupleNames: params.partner1Name && params.partner2Name
      ? `${params.partner1Name} & ${params.partner2Name}`
      : "Partner 1 & Partner 2",
    weddingDate: params.weddingDate ?? "",
    venue: params.venue ?? "",
    message: "We joyfully invite you to celebrate our wedding",
    dressCode: "",
    rsvpDeadline: "",
    time: "",
  }

  const { data, error } = await supabase
    .from("invitations")
    .insert({
      template_id: params.templateId ?? null,
      title: params.title,
      slug,
      canvas_json: defaultCanvasJson,
      status: "draft",
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export const updateInvitation = async (
  id: string,
  updates: Record<string, unknown>
) => {
  const { data, error } = await supabase
    .from("invitations")
    .update(updates)
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export const deleteInvitation = async (id: string) => {
  const { error } = await supabase
    .from("invitations")
    .delete()
    .eq("id", id)

  if (error) throw error
}

export const publishInvitation = async (id: string) => {
  const { data, error } = await supabase
    .from("invitations")
    .update({ status: "published" })
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export const incrementViewCount = async (slug: string) => {
  await supabase.rpc("increment_invitation_view_count", { invitation_slug: slug })
}

export const submitRSVP = async (rsvp: {
  invitation_id: string
  guest_name: string
  attending: boolean
  plus_one?: boolean
  dietary?: string | null
  message?: string | null
}) => {
  const { data, error } = await supabase
    .from("invitation_rsvps")
    .insert({
      invitation_id: rsvp.invitation_id,
      guest_name: rsvp.guest_name,
      attending: rsvp.attending,
      plus_one: rsvp.plus_one ?? false,
      dietary: rsvp.dietary ?? null,
      message: rsvp.message ?? null,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export const getRSVPResponses = async (invitationId: string) => {
  const { data, error } = await supabase
    .from("invitation_rsvps")
    .select("*")
    .eq("invitation_id", invitationId)
    .order("created_at", { ascending: false })

  if (error) throw error
  return data ?? []
}
