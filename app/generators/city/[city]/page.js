import Link from 'next/link'
import { cache } from 'react'
import { activeAds } from '../../../../lib/data'
import { summarize, cityKey, fmtN } from '../../../../lib/stats'
import Ads from '../../../Ads'
import Ld from '../../../Ld'
import { SITE, NAME } from '../../../../lib/site'

export const revalidate = 120
const load = cache(async raw => {
  let name = raw; try { name = decodeURIComponent(raw) } catch {}
  const rows = (await activeAds()).filter(g => cityKey(g.city) === cityKey(name))
  return { name: rows[0]?.city || name, rows, st: summarize(rows) }
})
export async function generateMetadata({ params }) {
  const { name, rows } = await load(params.city)
  const t = `مولدات للبيع والإيجار في ${name}`
  return { title: t, description: `${rows.length} إعلان مولد كهرباء وتاور لايت للبيع والإيجار في ${name}، مع الأسعار والقدرات وبيانات التواصل المباشر.`, alternates: { canonical: '/generators/city/' + encodeURIComponent(name) }, robots: { index: rows.length >= 3, follow: true } }
}
export default async function Page({ params }) {
  const { name, rows, st } = await load(params.city)
  const faq = [{ q: `كم عدد المولدات المعروضة في ${name}؟`, a: `يعرض الموقع حاليًا ${rows.length} إعلان نشط في ${name}.` }]
  if (st.n >= 3) faq.push({ q: `كم متوسط سعر المولدات في ${name}؟`, a: `بحسب الإعلانات الحالية يتراوح السعر بين ${fmtN(st.min)} و${fmtN(st.max)} جنيه، والوسيط ${fmtN(st.median)} جنيه${st.perKva ? ' (نحو ' + fmtN(st.perKva) + ' جنيه لكل KVA)' : ''}. هذه أسعار إعلانات وليست أسعار سوق رسمية.` })
  faq.push({ q: 'كيف أنزّل إعلان مولدي؟', a: `سجّل دخولك في ${NAME} واكتب «عندي مولد»، وسيسألك الوكيل خطوة بخطوة ثم تؤكد النشر.` })
  const ld = [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: rows.slice(0, 20).map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + '/generator/' + g.id, name: g.title })) }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
  return (
    <main className="art">
      <Ld data={ld} />
      <nav className="art-meta"><Link href="/">{NAME}</Link> › <Link href="/generators">المولدات</Link></nav>
      <h1>مولدات للبيع والإيجار في {name}</h1>
      {st.n >= 3 && <table className="tbl"><tbody>{[['الأقل', st.min], ['الربع الأدنى', st.p25], ['الوسيط', st.median], ['الربع الأعلى', st.p75], ['الأعلى', st.max], ['سعر الـ KVA (وسيط)', st.perKva]].map(([k, v]) => <tr key={k}><td>{k}</td><td>{fmtN(v)} جنيه</td></tr>)}</tbody></table>}
      {rows.length ? <Ads rows={rows} /> : <p>لا توجد إعلانات حاليًا في {name}.</p>}
      <section className="art-faq"><h2>أسئلة شائعة</h2>{faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
    </main>
  )
}
