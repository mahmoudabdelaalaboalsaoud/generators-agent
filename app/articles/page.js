import Link from 'next/link'
import { allArticles, minutes } from '../../lib/articles'
import { NAME } from '../../lib/site'

export const revalidate = 60
export const metadata = {
  title: 'مقالات ونصائح عن المولدات الكهربائية',
  description: 'مقالات عملية عن اختيار المولد المناسب وحساب القدرة وتشغيله بأمان، مكتوبة ومراجعة على مصادر موثوقة.',
  alternates: { canonical: '/articles' },
  openGraph: { title: 'مقالات ونصائح عن المولدات الكهربائية', url: '/articles', type: 'website', locale: 'ar_EG' },
}

export default async function Page() {
  const articles = await allArticles()
  return (
    <main className="art">
      <nav className="art-meta"><Link href="/">← {NAME}</Link></nav>
      <h1>مقالات ونصائح عن المولدات الكهربائية</h1>
      {articles.map(a => (
        <Link key={a.slug} href={'/articles/' + a.slug} className="art-card">
          <h2>{a.title}</h2>
          <p>{a.description}</p>
          <span className="art-meta">{a.category} · {minutes(a)} دقائق قراءة</span>
        </Link>
      ))}
    </main>
  )
}
