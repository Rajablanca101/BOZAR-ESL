import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://bahazugxprqalmglbaae.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_GJgQC6TPTn84jI_bMDsBgw_atEXffyi";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
