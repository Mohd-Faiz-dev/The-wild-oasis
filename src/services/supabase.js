import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://npxbzmjceqbmzmvnivto.supabase.co";
// eslint-disable-next-line no-undef
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5weGJ6bWpjZXFibXptdm5pdnRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMyMjAyODcsImV4cCI6MjA3ODc5NjI4N30.WcFk7e9oBb-Blj5sZ4lImUWmdANJRPDM3b5xVfYIUb4";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
