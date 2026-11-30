import Link from 'next/link'
import { notFound } from 'next/navigation'
import { activeAds } from '../../../../lib/data'
import { summarize, fmtN, STD_KVA } from '../../../../lib/stats'
import Ads from '../../../Ads'
import Ld from '../../../Ld'
import { NAME } from '../../../../lib/site'

export const revalidate = 120
export const generateStaticParams = () => STD_KVA.map(k => ({ kva: String(k) }))
const rowsFor = async k => (await activeAds()).filter(g => g.kva >= k * 0.9 && g.kva <= k * 1.1)

export async function generateMetadata({ params }) {
  const k = Number(params.kva); if (!STD_KVA.includes(k)) return {}
  const rows = await rowsFor(k)
  return { title: `مولد ${k} كيلو KVA للبيع والإيجار: الأسعار والمواصفات`, description: `كل ما تحتاجه عن مولد ${k} KVA (≈${k * 0.8} كيلو وات فعلية): الأحمال المناسبة وإعلانات للبيع والإيجار.`, alternates: { canonical: '/generators/size/' + k }, robots: { index: rows.length >= 3, follow: true } }
}
export default async function Page({ params }) {
  const k = Number(params.kva); if (!STD_KVA.includes(k)) notFound()
  const rows = await rowsFor(k), st = summarize(rows), kw = k * 0.8
  const faq = [
    { q: `كم كيلو وات يعطي مولد ${k} KVA؟`, a: `بمعامل قدرة 0.8 الشائع يعطي نحو ${kw} كيلو وات فعلية (kW = KVA × 0.8).` },
    { q: `ما الأحمال التي يخدمها مولد ${k} KVA؟`, a: `مع هامش أمان 25% يخدم بأمان أحمال تشغيل مستمرة حتى نحو ${(kw / 1.25).toFixed(1)} كيلو وات، بشرط ألا تتسبب المحركات الكبيرة في حمل بدء زائد.` },
  ]
  if (st.n >= 3) faq.push({ q: `كم سعر مولد ${k} كيلو؟`, a: `بحسب الإعلانات الحالية: من ${fmtN(st.min)} إلى ${fmtN(st.max)} جنيه، والوسيط ${fmtN(st.median)}. أسعار إعلانات وليست رسمية.` })
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  return (
    <main className="art">
      <Ld data={ld} />
      <nav className="art-meta"><Link href="/">{NAME}</Link> › <Link href="/generators">المولدات</Link></nav>
      <h1>مولد {k} كيلو KVA للبيع والإيجار</h1>
      <p>مولد {k} KVA يقابل تقريبًا {kw} كيلو وات فعلية. ولحساب حمولتك بدقة استخدم <Link href="/tools/generator-calculator">حاسبة اختيار المولد</Link>، ولمقارنة الشراء بالإيجار استخدم <Link href="/tools/buy-vs-rent">حاسبة الشراء أم الإيجار</Link>.</p>
      {rows.length ? <Ads rows={rows} /> : <p>لا توجد إعلانات بهذه القدرة حاليًا.</p>}
      <section className="art-faq"><h2>أسئلة شائعة</h2>{faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
    </main>
  )
}
