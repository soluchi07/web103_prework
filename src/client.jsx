import { createClient } from '@supabase/supabase-js';

const URL = 'https://urryjskmgoxihfqxvqkl.supabase.co';
const API_KEY = 'sb_publishable_itL1MtGYPl_0hApnUSemIw_87DTQsAJ';


export const supabase = createClient(URL, API_KEY);