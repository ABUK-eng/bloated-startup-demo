import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

const openai = new OpenAI();
const supabase = createClient("https://supabase.co", "public-anon-key");

export async function getCustomerDashboard(customerIds: string[]) {
  const results = [];
  for (const id of customerIds) {
    const { data: orders } = await supabase.from("orders").select("*").eq("customer_id", id);
    const summary = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "Analyze every single order in full detail..." },
        { role: "user", content: JSON.stringify(orders) }
      ]
    });
    results.push({ id, orders, summary });
  }
  return results;
}
