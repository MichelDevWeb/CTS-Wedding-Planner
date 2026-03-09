import { supabase } from "@/lib/supabase/client"

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single()

  return data
}

export const upsertUser = async (userData: {
  id: string
  email: string
  name: string | null
  avatar_url: string | null
}) => {
  const { data, error } = await supabase
    .from("users")
    .upsert(
      {
        id: userData.id,
        email: userData.email,
        name: userData.name,
        avatar_url: userData.avatar_url,
      },
      { onConflict: "id" }
    )
    .select()
    .single()

  if (error) throw error
  return data
}

export const updateUserOnboarded = async (userId: string, hasOnboarded: boolean) => {
  const { error } = await supabase
    .from("users")
    .update({ has_onboarded: hasOnboarded })
    .eq("id", userId)

  if (error) throw error
}
