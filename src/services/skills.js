import { supabase } from "../lib/supabase.js";

export async function getSkills() {
  const { data, error } = await supabase
    .from("skills")
    .select(
      `
    *,
    category:categories (
      id,
      name
    )
  `,
    )
    .order("created_at", { ascending: false });
  if (error) {
    return error;
  } else {
    return data;
  }
}
