import './globals.css'
import './extra.css'
import { SITE, NAME } from '../lib/site'

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: NAME + ' | بيع وإيجار المولدات الكهربائية', template: '%s | ' + NAME },
  description: 'ابحث عن مولد كهرباء أو تاور لايت للبيع والإيجار، وانزل إعلانك، واحسب القدرة المناسبة بمساعدة وكيل ذكي.',
  openGraph: { siteName: NAME, locale: 'ar_EG', type: 'website' },
}
export const viewport = { themeColor: '#0b1220' }

export default function L({ children }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>
}
