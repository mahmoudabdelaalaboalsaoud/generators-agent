import Link from 'next/link'
import Rent from '../Rent'
import Ld from '../../Ld'
import { SITE } from '../../../lib/site'
export const metadata = { title: 'هل الأفضل شراء مولد أم استئجاره؟ حاسبة التكلفة', description: 'قارن تكلفة شراء مولد بإيجاره: اهلاك وتكلفة مال وصيانة ووقود، مع نقطة التعادل بالساعات في السنة.', alternates: { canonical: '/tools/buy-vs-rent' } }
const faq = [{ q: `متى يكون شراء المولد أوفر من إيجاره؟`, a: `عندما تتجاوز ساعات التشغيل السنوية نقطة التعادل التي تحسبها الأداة من أرقامك.` }, { q: `ما التكاليف التي تدخل في الحساب؟`, a: `إهلاك قيمة المولد، وتكلفة المال، والصيانة، والوقود، مقابل تكلفة الإيجار لنفس الساعات.` }]
export default function Page() {
  const ld = [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'هل الأفضل شراء مولد أم استئجاره؟ حاسبة التكلفة', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', inLanguage: 'ar', url: SITE + '/tools/buy-vs-rent', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EGP' } }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
  return (
    <main className="art">
      <Ld data={ld} />
      <nav className="art-meta"><Link href="/generators">← المولدات</Link></nav>
      <h1>شراء مولد أم إيجاره؟</h1>
      <p>المعادلة: التكلفة الثابتة السنوية = (السعر × (1 − قيمة إعادة البيع)) ÷ عدد السنوات + السعر × تكلفة المال + السعر × نسبة الصيانة. تكلفة الملكية = الثابتة + ساعات التشغيل × (لتر/ساعة × سعر اللتر). ونقطة التعادل = الثابتة ÷ (إيجار الساعة − وقود الساعة). فوق هذه الساعات يكون الشراء أوفر، وتحتها الإيجار. أدخل أرقامك أنت، والقيم الافتراضية للتجربة فقط.</p>
      <Rent />
      <section className="art-faq"><h2>أسئلة شائعة</h2>{faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
    </main>
  )
}
