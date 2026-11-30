import Link from 'next/link'
export const metadata = { title: 'أدوات المولدات الكهربائية', description: 'حاسبات مجانية: اختيار قدرة المولد المناسبة، ومقارنة تكلفة الشراء بالإيجار.', alternates: { canonical: '/tools' } }
export default function Page() {
  return (
    <main className="art">
      <h1>أدوات المولدات الكهربائية</h1>
      <Link className="art-card" href="/tools/generator-calculator"><h2>🧮 حاسبة اختيار المولد</h2><p>من أجهزتك إلى المقاس المناسب بالـ KVA.</p></Link>
      <Link className="art-card" href="/tools/buy-vs-rent"><h2>⚖️ شراء أم إيجار؟</h2><p>نقطة التعادل بالساعات والتكلفة السنوية.</p></Link>
    </main>
  )
}
