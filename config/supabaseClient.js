import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Test the connection
supabase.auth.getSession()
  .then(() => {
    console.log('Connected to Supabase');
  })
  .catch(error => {
    console.error('Error connecting to Supabase:', error.message);
  });

export default supabase;
