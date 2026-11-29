import { articles } from '../content/articles'
import { SITE } from '../lib/site'

export default function sitemap() {
  return [
    { url: SITE, lastModified: new Date() },
    { url: SITE + '/articles', lastModified: new Date() },
    ...articles.map(a => ({ url: SITE + '/articles/' + a.slug, lastModified: a.updated })),
  ]
}
