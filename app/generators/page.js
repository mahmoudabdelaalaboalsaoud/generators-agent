import Link from 'next/link'
import { activeAds, groupBy } from '../../lib/data'
import { cityKey, STD_KVA } from '../../lib/stats'
import Ads from '../Ads'
import { NAME } from '../../lib/site'

export const revalidate = 120
export const metadata = { title: 'مولدات كهرباء للبيع والإيجار', description: 'تصفح إعلانات المولدات والتاور لايت للبيع والإيجار حسب المدينة والقدرة، مع حاسبات اختيار المولد والمقارنة بين الشراء والإيجار.', alternates: { canonical: '/generators' } }

export default async function Page() {
  const ads = await activeAds()
  const cities = [...groupBy(ads, g => cityKey(g.city)).values()].map(r => [r[0].city, r.length]).sort((a, b) => b[1] - a[1])
  const sizes = STD_KVA.map(k => [k, ads.filter(g => g.kva >= k * 0.9 && g.kva <= k * 1.1).length]).filter(x => x[1] > 0)
  return (
    <main className="art">
      <nav className="art-meta"><Link href="/">← {NAME}</Link></nav>
      <h1>مولدات كهرباء للبيع والإيجار</h1>
      <div className="chips" style={{ justifyContent: 'flex-start' }}>
        <Link className="chip on" href="/tools/generator-calculator">🧮 حاسبة اختيار المولد</Link>
        <Link className="chip on" href="/tools/buy-vs-rent">⚖️ شراء أم إيجار؟</Link>
        <Link className="chip" href="/articles">📰 المقالات</Link>
      </div>
      {cities.length > 0 && <><h2>حسب المدينة</h2><div className="chips" style={{ justifyContent: 'flex-start' }}>{cities.map(([c, n]) => <Link key={c} className="chip" href={'/generators/city/' + encodeURIComponent(c)}>{c} ({n})</Link>)}</div></>}
      {sizes.length > 0 && <><h2>حسب القدرة</h2><div className="chips" style={{ justifyContent: 'flex-start' }}>{sizes.map(([k, n]) => <Link key={k} className="chip" href={'/generators/size/' + k}>{k} KVA ({n})</Link>)}</div></>}
      <h2>أحدث الإعلانات</h2>
      {ads.length ? <Ads rows={ads.slice(0, 24)} /> : <p>لا توجد إعلانات بعد.</p>}
    </main>
  )
}
