const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = "https://knkbiuaizusuhurxkzxo.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtua2JpdWFpenVzdWh1cnhrenhvIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY1NzkxNywiZXhwIjoyMDcyMjMzOTE3fQ.AHPHLZGvP6wGxIeSB64esFflMNpyyFgle4TVa3AtAeQ";

const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  const { data, error } = await supabase.from("health_tips").select("*");
  if (error) console.error("Error:", error);
  else console.log("Data:", data);
}

test();
