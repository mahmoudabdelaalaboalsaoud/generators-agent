import { createClient } from '@supabase/supabase-js'
import { cache } from 'react'
export const sbPub = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
export const activeAds = cache(async () => {
  try { const { data } = await sbPub().from('generators').select('*').eq('status', 'active').order('created_at', { ascending: false }).limit(500); return data || [] } catch { return [] }
})
export function groupBy(rows, keyFn) { const m = new Map(); for (const r of rows) { const k = keyFn(r); if (!k) continue; (m.get(k) || m.set(k, []).get(k)).push(r) } return m }
