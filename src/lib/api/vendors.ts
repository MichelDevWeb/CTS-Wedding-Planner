import { supabase } from "@/lib/supabase/client"

export const getVendorCategories = async () => {
  const { data, error } = await supabase
    .from("vendor_categories")
    .select("*")
    .order("name")

  if (error) throw error
  return data ?? []
}

export const getVendors = async (filters?: {
  categoryId?: string
  search?: string
  priceRange?: string
}) => {
  let query = supabase
    .from("vendors")
    .select("*, vendor_categories(name), user_vendors(id)")
    .order("name")

  if (filters?.categoryId) {
    query = query.eq("category_id", filters.categoryId)
  }

  if (filters?.search) {
    query = query.ilike("name", `%${filters.search}%`)
  }

  if (filters?.priceRange) {
    query = query.eq("price_range", filters.priceRange)
  }

  const { data, error } = await query

  if (error) throw error

  return (data ?? []).map((vendor) => ({
    ...vendor,
    isSaved: Array.isArray(vendor.user_vendors) && vendor.user_vendors.length > 0,
  }))
}

export const saveVendor = async (vendorData: {
  vendor_id: string
  notes?: string | null
  contract_status?: string
  payment_schedule?: unknown
}) => {
  const { data, error } = await supabase
    .from("user_vendors")
    .insert({
      vendor_id: vendorData.vendor_id,
      notes: vendorData.notes || null,
      contract_status: vendorData.contract_status || "none",
      payment_schedule: vendorData.payment_schedule || null,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export const unsaveVendor = async (vendorId: string) => {
  const { error } = await supabase
    .from("user_vendors")
    .delete()
    .eq("vendor_id", vendorId)

  if (error) throw error
}

export const updateSavedVendor = async (
  id: string,
  updates: Record<string, unknown>
) => {
  const { data, error } = await supabase
    .from("user_vendors")
    .update(updates)
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export const getSavedVendors = async () => {
  const { data, error } = await supabase
    .from("user_vendors")
    .select("*, vendors(*, vendor_categories(name))")
    .order("created_at", { ascending: false })

  if (error) throw error
  return data ?? []
}
