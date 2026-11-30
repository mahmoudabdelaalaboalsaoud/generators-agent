import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { sbPub, activeAds } from '../../../lib/data'
import { similarity, summarize, fmtN } from '../../../lib/stats'
import Reveal from '../../Reveal'
import Ads from '../../Ads'
import Ld from '../../Ld'
import { SITE, NAME } from '../../../lib/site'

export const revalidate = 120
const get = cache(async id => {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null
  try { const { data } = await sbPub().from('generators').select('*').eq('id', id).eq('status', 'active').maybeSingle(); return data } catch { return null }
})
const label = g => `${g.title} ${g.deal === 'rent' ? 'للإيجار' : 'للبيع'} في ${g.city}`

export async function generateMetadata({ params }) {
  const g = await get(params.id)
  if (!g) return { robots: { index: false } }
  const d = `${label(g)} بسعر ${fmtN(g.price)} جنيه${g.kva ? ' — قدرة ' + g.kva + ' كيلو' : ''}${g.fuel ? ' — ' + g.fuel : ''}${g.condition ? ' — ' + g.condition : ''}. تواصل مباشرة مع المعلن.`
  return { title: label(g), description: d, alternates: { canonical: '/generator/' + g.id }, openGraph: { title: label(g), description: d, type: 'website', locale: 'ar_EG', images: g.images?.[0] ? [g.images[0]] : undefined } }
}

export default async function Page({ params }) {
  const g = await get(params.id)
  if (!g) notFound()
  const all = (await activeAds()).filter(x => x.id !== g.id)
  const similar = all.map(x => [similarity(g, x), x]).sort((a, b) => b[0] - a[0]).slice(0, 4).map(p => p[1])
  const peers = all.filter(x => x.deal === g.deal && g.kva && x.kva >= g.kva * 0.8 && x.kva <= g.kva * 1.25)
  const st = summarize(peers)
  const verdict = st.n >= 3 && g.price ? (g.price > st.p75 ? 'أعلى من أغلب الإعلانات المشابهة' : g.price < st.p25 ? 'أقل من أغلب الإعلانات المشابهة' : 'ضمن النطاق المعتاد للإعلانات المشابهة') : null
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Product', name: g.title, description: g.description || label(g), image: g.images || [], brand: g.brand ? { '@type': 'Brand', name: g.brand } : undefined, offers: { '@type': 'Offer', price: g.price, priceCurrency: 'EGP', availability: 'https://schema.org/InStock', url: SITE + '/generator/' + g.id, areaServed: g.city } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['الرئيسية', SITE], ['المولدات', SITE + '/generators'], [g.title, SITE + '/generator/' + g.id]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ]
  const rows = [['النوع', g.kind === 'light_tower' ? 'تاور لايت' : 'مولد'], ['الصفقة', g.deal === 'rent' ? 'إيجار' : 'بيع'], ['الماركة', g.brand], ['القدرة', g.kva && g.kva + ' كيلو (KVA)'], ['الوقود', g.fuel], ['الحالة', g.condition], ['ساعات التشغيل', g.hours], ['المدينة', g.city]].filter(r => r[1])
  return (
    <main className="art">
      <Ld data={ld} />
      <nav className="art-meta"><Link href="/">{NAME}</Link> › <Link href="/generators">المولدات</Link> › <Link href={'/generators/city/' + encodeURIComponent(g.city)}>{g.city}</Link></nav>
      <h1>{label(g)}</h1>
      {g.images?.[0] && <img src={g.images[0]} alt={g.title} width="640" height="420" style={{ width: '100%', height: 'auto', borderRadius: 14 }} />}
      <p className="price" style={{ fontSize: 24 }}>{fmtN(g.price)} جنيه</p>
      {verdict && <p className="art-meta">مقارنة بـ {st.n} إعلان مشابه: السعر {verdict} (المتوسط {fmtN(st.median)} جنيه).</p>}
      <table className="tbl"><tbody>{rows.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table>
      <Reveal phone={g.phone} />
      <p className="art-meta" style={{ marginTop: 14 }}>انشر الإعلان: <a href={'https://wa.me/?text=' + encodeURIComponent(label(g) + ' ' + SITE + '/generator/' + g.id)} target="_blank" rel="noopener">واتساب</a></p>
      {similar.length > 0 && <><h2>إعلانات مشابهة</h2><Ads rows={similar} /></>}
    </main>
  )
}
