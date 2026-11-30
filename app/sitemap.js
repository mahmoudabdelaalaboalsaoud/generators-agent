import { allArticles } from '../lib/articles'
import { activeAds, groupBy } from '../lib/data'
import { cityKey, STD_KVA } from '../lib/stats'
import { SITE } from '../lib/site'

export const revalidate = 300
export default async function sitemap() {
  const [articles, ads] = await Promise.all([allArticles(), activeAds()])
  const now = new Date()
  const cities = [...groupBy(ads, g => cityKey(g.city)).values()].filter(r => r.length >= 3).map(r => r[0].city)
  const sizes = STD_KVA.filter(k => ads.filter(g => g.kva >= k * 0.9 && g.kva <= k * 1.1).length >= 3)
  return [
    ...['', '/generators', '/articles', '/tools', '/tools/generator-calculator', '/tools/buy-vs-rent'].map(p => ({ url: SITE + p, lastModified: now })),
    ...articles.map(a => ({ url: SITE + '/articles/' + a.slug, lastModified: a.updated })),
    ...cities.map(c => ({ url: SITE + '/generators/city/' + encodeURIComponent(c), lastModified: now })),
    ...sizes.map(k => ({ url: SITE + '/generators/size/' + k, lastModified: now })),
    ...ads.slice(0, 500).map(g => ({ url: SITE + '/generator/' + g.id, lastModified: g.created_at })),
  ]
}
