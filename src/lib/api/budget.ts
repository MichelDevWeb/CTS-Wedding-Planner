import { supabase } from "@/lib/supabase/client"

export const getBudgetCategories = async () => {
  const { data, error } = await supabase
    .from("budget_categories")
    .select("*")
    .order("name")

  if (error) throw error
  return data ?? []
}

export const getBudgetItems = async () => {
  const { data, error } = await supabase
    .from("budget_items")
    .select("*, budget_categories(name, icon)")
    .order("created_at", { ascending: false })

  if (error) throw error
  return data ?? []
}

export const getBudgetTotals = async () => {
  const { data, error } = await supabase
    .from("budget_items")
    .select("estimated_cost, actual_cost")

  if (error) throw error

  const totalEstimated = (data ?? []).reduce(
    (sum, item) => sum + (Number(item.estimated_cost) || 0),
    0
  )
  const totalActual = (data ?? []).reduce(
    (sum, item) => sum + (Number(item.actual_cost) || 0),
    0
  )

  return { totalEstimated, totalActual }
}

export const createBudgetItem = async (item: {
  category_id: string
  name: string
  estimated_cost: string
  actual_cost?: string
  payment_status?: string
  note?: string | null
}) => {
  const { data, error } = await supabase
    .from("budget_items")
    .insert({
      category_id: item.category_id,
      name: item.name,
      estimated_cost: item.estimated_cost,
      actual_cost: item.actual_cost ?? "0",
      payment_status: item.payment_status ?? "unpaid",
      note: item.note ?? null,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export const updateBudgetItem = async (
  id: string,
  updates: Record<string, unknown>
) => {
  const { data, error } = await supabase
    .from("budget_items")
    .update(updates)
    .eq("id", id)
    .select()
    .single()

  if (error) throw error
  return data
}

export const deleteBudgetItem = async (id: string) => {
  const { error } = await supabase
    .from("budget_items")
    .delete()
    .eq("id", id)

  if (error) throw error
}
