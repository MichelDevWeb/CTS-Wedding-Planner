import { supabase } from "@/lib/supabase/client"

export const getGuests = async () => {
  const { data, error } = await supabase
    .from("guests")
    .select("*, seating_tables(name)")
    .order("created_at", { ascending: false })

  if (error) throw error
  return data ?? []
}

export const getGuestStats = async () => {
  const { data, error } = await supabase
    .from("guests")
    .select("rsvp_status")

  if (error) throw error

  const guests = data ?? []
  return {
    total: guests.length,
    confirmed: guests.filter((g) => g.rsvp_status === "confirmed").length,
    pending: guests.filter((g) => g.rsvp_status === "pending").length,
    declined: guests.filter((g) => g.rsvp_status === "declined").length,
  }
}

export const createGuest = async (guest: {
  name: string
  email?: string | null
  phone?: string | null
  group_tag?: string
  plus_one?: boolean
  dietary?: string | null
  note?: string | null
}) => {
  const { data, error } = await supabase
    .from("guests")
    .insert({
      name: guest.name,
      email: guest.email || null,
      phone: guest.phone || null,
      group_tag: guest.group_tag || "friend",
      plus_one: guest.plus_one ?? false,
      dietary: guest.dietary || null,
      note: guest.note || null,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export const updateGuest = async (id: string, updates: Record<string, unknown>) => {
  const { data, error } = await supabase
    .from("guests")
    .update(updates)
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export const deleteGuest = async (id: string) => {
  const { error } = await supabase
    .from("guests")
    .delete()
    .eq("id", id)

  if (error) throw error
}

export const bulkCreateGuests = async (
  guests: Array<{
    name: string
    email?: string | null
    phone?: string | null
    group_tag?: string
    plus_one?: boolean
  }>
) => {
  const { data, error } = await supabase
    .from("guests")
    .insert(guests)
    .select()

  if (error) throw error
  return data ?? []
}
