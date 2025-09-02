import { createClient } from "@supabase/supabase-js";

// Supabase credentials
const supabaseUrl = "https://knkbiuaizusuhurxkzxo.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtua2JpdWFpenVzdWh1cnhrenhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2NTc5MTcsImV4cCI6MjA3MjIzMzkxN30.YdIBXo9lZgxZykacN87Yaygh8YGYSBOxqUx8adEv7W8";

// Initialize Supabase client
export const supabase = createClient(supabaseUrl, supabaseKey);

// Fetch health tips
export async function fetchHealthTips() {
  try {
    const { data, error } = await supabase.from("health_tips").select("*");
    if (error) {
      console.error("Supabase fetch error:", error);
      return [];
    }
    console.log("Fetched health tips:", data); // <-- debug log
    return data;
  } catch (err) {
    console.error("Unexpected error fetching health tips:", err);
    return [];
  }
}
