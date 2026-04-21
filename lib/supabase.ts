import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseKey) {
  console.warn('[floh-flow] Supabase credentials not found. App will not have data persistence.');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// Helper functions for database operations
export async function getMarkets() {
  const { data, error } = await supabase
    .from('markets')
    .select('*')
    .order('popularity_score', { ascending: false });
  
  if (error) {
    console.error('[floh-flow] Error fetching markets:', error);
    return [];
  }
  return data;
}

export async function getMarketById(id: string) {
  const { data, error } = await supabase
    .from('markets')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) {
    console.error('[floh-flow] Error fetching market:', error);
    return null;
  }
  return data;
}

export async function getMarketCheckIns(marketId: string) {
  const { data, error } = await supabase
    .from('market_check_ins')
    .select('*')
    .eq('market_id', marketId)
    .order('created_at', { ascending: false })
    .limit(100);
  
  if (error) {
    console.error('[floh-flow] Error fetching check-ins:', error);
    return [];
  }
  return data;
}

export async function createCheckIn(checkIn: any) {
  const { data, error } = await supabase
    .from('market_check_ins')
    .insert([checkIn])
    .select();
  
  if (error) {
    console.error('[floh-flow] Error creating check-in:', error);
    return null;
  }
  return data[0];
}

export async function getInstagramPosts(marketId: string) {
  const { data, error } = await supabase
    .from('market_instagram_posts')
    .select('*')
    .eq('market_id', marketId)
    .order('posted_at', { ascending: false })
    .limit(20);
  
  if (error) {
    console.error('[floh-flow] Error fetching Instagram posts:', error);
    return [];
  }
  return data;
}

export async function getMarketLiveStatus(marketId: string) {
  const { data, error } = await supabase
    .from('market_live_status')
    .select('*')
    .eq('market_id', marketId)
    .single();
  
  if (error) {
    console.error('[floh-flow] Error fetching live status:', error);
    return null;
  }
  return data;
}
