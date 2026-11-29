import { allArticles } from '../lib/articles'
import { SITE } from '../lib/site'

export const revalidate = 60
export default async function sitemap() {
  const articles = await allArticles()
  return [
    { url: SITE, lastModified: new Date() },
    { url: SITE + '/articles', lastModified: new Date() },
    ...articles.map(a => ({ url: SITE + '/articles/' + a.slug, lastModified: a.updated })),
  ]
}
