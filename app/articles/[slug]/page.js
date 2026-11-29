import Link from 'next/link'
import { notFound } from 'next/navigation'
import { allArticles, getArticle, minutes } from '../../../lib/articles'
import Body from '../Body'
import { SITE, NAME } from '../../../lib/site'

export const revalidate = 60

export async function generateMetadata({ params }) {
  const a = await getArticle(params.slug)
  if (!a) return {}
  return {
    title: a.title,
    description: a.description,
    keywords: a.keywords,
    alternates: { canonical: '/articles/' + a.slug },
    openGraph: { title: a.title, description: a.description, type: 'article', locale: 'ar_EG', publishedTime: a.date, modifiedTime: a.updated, url: '/articles/' + a.slug, siteName: NAME },
  }
}

export default async function Page({ params }) {
  const a = await getArticle(params.slug)
  if (!a) notFound()
  const url = SITE + '/articles/' + a.slug
  const ld = [{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, datePublished: a.date, dateModified: a.updated, inLanguage: 'ar', mainEntityOfPage: url, author: { '@type': 'Organization', name: NAME }, publisher: { '@type': 'Organization', name: NAME } }]
  if (a.faq.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: a.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
  const more = (await allArticles()).filter(x => x.slug !== a.slug).slice(0, 4)
  return (
    <main className="art">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav className="art-meta"><Link href="/">{NAME}</Link> › <Link href="/articles">المقالات</Link></nav>
      <article>
        <h1>{a.title}</h1>
        <div className="art-meta">{a.category} · {minutes(a)} دقائق قراءة · آخر تحديث {a.updated}</div>
        <Body text={a.body} />
      </article>
      {a.faq.length > 0 && <section className="art-faq"><h2>أسئلة شائعة</h2>{a.faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>}
      <div className="art-cta">
        <p>تدوّر على مولد أو تاور لايت (بيع أو إيجار)؟ أو عندك مولد وعايز تنزل إعلانه؟</p>
        <Link href="/">افتح {NAME} ⚡</Link>
      </div>
      {a.sources.length > 0 && <section className="art-src"><h2>المصادر</h2><ul>{a.sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>)}</ul></section>}
      {more.length > 0 && <section><h2>اقرأ أيضًا</h2>{more.map(m => <Link key={m.slug} href={'/articles/' + m.slug} className="art-card"><h2>{m.title}</h2><p>{m.description}</p></Link>)}</section>}
    </main>
  )
}
