import Link from 'next/link'
import Calc from '../Calc'
import Ld from '../../Ld'
import { SITE } from '../../../lib/site'
export const metadata = { title: 'حاسبة اختيار المولد المناسب (KVA)', description: 'احسب قدرة المولد المناسبة لبيتك أو محلك من أجهزتك: حمل التشغيل وذروة بدء المحركات والمقاس التجاري المقترح بالـ KVA.', alternates: { canonical: '/tools/generator-calculator' } }
const faq = [{ q: `كيف أحسب قدرة المولد المناسب؟`, a: `اجمع قدرة الأجهزة التي تعمل معًا بالكيلو وات، واقسمها على 0.8، وأضف هامش أمان نحو 25%، ثم راعِ بدء تشغيل المحركات كالتكييف والمضخات.` }, { q: `هل الحاسبة دقيقة؟`, a: `هي تقدير هندسي مبسّط يعتمد على قيم قابلة للتعديل، ويُنصح بمراجعة مهندس كهرباء للأحمال الكبيرة.` }]
export default function Page() {
  const ld = [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'حاسبة اختيار المولد المناسب (KVA)', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', inLanguage: 'ar', url: SITE + '/tools/generator-calculator', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EGP' } }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
  return (
    <main className="art">
      <Ld data={ld} />
      <nav className="art-meta"><Link href="/generators">← المولدات</Link></nav>
      <h1>حاسبة اختيار المولد المناسب</h1>
      <p>أدخل عدد كل جهاز سيعمل معًا. المعادلات: حمل التشغيل kW = مجموع (وات × العدد) ÷ 1000 × نسبة التزامن. القدرة بالـ KVA = kW ÷ معامل القدرة × (1 + هامش الأمان). ولبدء المحركات: نضيف لأكبر محرك وات × (مضاعف البدء − 1)، ثم نقسم على معامل القدرة وعلى 1.5 كافتراض تحفظي أن المولد يتحمل حملًا أعلى من قدرته لثوانٍ معدودة. المقاس المقترح هو أقرب مقاس تجاري أكبر من الأعلى بين الشرطين. القيم الافتراضية للأجهزة تقريبية فعدّلها حسب ملصق جهازك، والنتيجة للاسترشاد ولا تغني عن مهندس.</p>
      <Calc />
      <section className="art-faq"><h2>أسئلة شائعة</h2>{faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
    </main>
  )
}
