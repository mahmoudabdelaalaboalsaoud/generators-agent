import { createClient } from '@supabase/supabase-js'
import { articles as local } from '../content/articles'
export { minutes } from '../content/articles'

export async function allArticles() {
  let rows = []
  try {
    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    const { data } = await sb.from('articles').select('*').eq('published', true).order('created_at', { ascending: false })
    rows = (data || []).map(r => ({
      slug: r.slug, title: r.title, description: r.description || '', category: r.category || 'مقالات', keywords: r.keywords || [],
      body: r.body || '', faq: r.faq || [], sources: r.sources || [],
      date: String(r.created_at).slice(0, 10), updated: String(r.updated_at || r.created_at).slice(0, 10),
    }))
  } catch {}
  const have = new Set(rows.map(a => a.slug))
  return [...rows, ...local.filter(a => !have.has(a.slug))]
}
export const getArticle = async slug => (await allArticles()).find(a => a.slug === slug)
