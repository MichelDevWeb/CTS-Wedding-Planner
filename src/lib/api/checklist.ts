import { supabase } from "@/lib/supabase/client"

export const getChecklistCategories = async () => {
  const { data, error } = await supabase
    .from("checklist_categories")
    .select("*")
    .order("sort_order")

  if (error) throw error
  return data ?? []
}

export const getUserChecklistItems = async () => {
  const { data, error } = await supabase
    .from("user_checklist_items")
    .select("*, checklist_categories(name, icon)")
    .order("sort_order")

  if (error) throw error
  return data ?? []
}

export const getUserChecklistItemCount = async () => {
  const { count, error } = await supabase
    .from("user_checklist_items")
    .select("*", { count: "exact", head: true })

  if (error) throw error
  return count ?? 0
}

export const initializeUserChecklist = async () => {
  const { data: defaultItems, error: fetchError } = await supabase
    .from("default_checklist_items")
    .select("*")
    .order("sort_order")

  if (fetchError) throw fetchError
  if (!defaultItems || defaultItems.length === 0) return

  const userItems = defaultItems.map((item) => ({
    checklist_item_id: item.id,
    title: item.title,
    description: item.description,
    category_id: item.category_id,
    sort_order: item.sort_order,
    is_completed: false,
  }))

  const { error } = await supabase
    .from("user_checklist_items")
    .insert(userItems)

  if (error) throw error
}

export const toggleChecklistItem = async (id: string, isCompleted: boolean) => {
  const { error } = await supabase
    .from("user_checklist_items")
    .update({ is_completed: isCompleted })
    .eq("id", id)

  if (error) throw error
}

export const createChecklistItem = async (item: {
  title: string
  description?: string | null
  due_date?: string | null
  category_id: string
}) => {
  const { data, error } = await supabase
    .from("user_checklist_items")
    .insert({
      title: item.title,
      description: item.description ?? null,
      due_date: item.due_date ?? null,
      category_id: item.category_id,
      is_completed: false,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export const deleteChecklistItem = async (id: string) => {
  const { error } = await supabase
    .from("user_checklist_items")
    .delete()
    .eq("id", id)

  if (error) throw error
}
