import { supabase } from "@/lib/supabase/client"

export type WeddingProfile = {
  id: string
  user_id: string
  partner1_name: string
  partner2_name: string
  wedding_date: string | null
  venue: string | null
  budget_total: string
  guest_count_estimate: number
  style: string
  created_at: string
  updated_at: string
}

export const getWeddingProfile = async () => {
  const { data, error } = await supabase
    .from("wedding_profiles")
    .select("*")
    .limit(1)
    .single()

  if (error && error.code !== "PGRST116") throw error
  return data as WeddingProfile | null
}

export const createWeddingProfile = async (profile: {
  partner1_name: string
  partner2_name: string
  wedding_date?: string | null
  venue?: string | null
  budget_total?: string
  guest_count_estimate?: number
  style?: string
}) => {
  const { data, error } = await supabase
    .from("wedding_profiles")
    .insert({
      partner1_name: profile.partner1_name,
      partner2_name: profile.partner2_name,
      wedding_date: profile.wedding_date || null,
      venue: profile.venue || null,
      budget_total: profile.budget_total ?? "0",
      guest_count_estimate: profile.guest_count_estimate ?? 0,
      style: profile.style ?? "classic",
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export const updateWeddingProfile = async (updates: {
  partner1_name?: string
  partner2_name?: string
  wedding_date?: string | null
  venue?: string | null
  budget_total?: string
  guest_count_estimate?: number
  style?: string
}) => {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  const { data, error } = await supabase
    .from("wedding_profiles")
    .update(updates)
    .eq("user_id", user.id)
    .select()
    .single()

  if (error) throw error
  return data
}
