export const STD_KVA = [10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 125, 150, 200, 250, 300, 400, 500, 650, 800, 1000]
export const fmtN = n => (n == null ? '—' : Math.round(n).toLocaleString('en'))
export const cityKey = s => (s || '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^ال/, '').trim()
// كوانتايل بالاستيفاء الخطي: أدق من المتوسط لأنه لا يتأثر بالأسعار الشاذة
export const quant = (a, p) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), i = (s.length - 1) * p, lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo) }
export function summarize(rows) {
  const pr = rows.map(r => Number(r.price)).filter(x => x > 0)
  const pk = rows.filter(r => r.price > 0 && r.kva > 0).map(r => r.price / r.kva)
  return { n: rows.length, min: quant(pr, 0), p25: quant(pr, 0.25), median: quant(pr, 0.5), p75: quant(pr, 0.75), max: quant(pr, 1), perKva: quant(pk, 0.5) }
}
// تشابه إعلانين: مجموع موزون، والقدرة تُقاس بالمسافة اللوغاريتمية (100 مقابل 125 أقرب من 100 مقابل 150)
export function similarity(a, b) {
  let s = 0
  if (a.deal === b.deal) s += 3
  if (a.kind === b.kind) s += 2
  if (a.city && cityKey(a.city) === cityKey(b.city)) s += 2
  if (a.brand && a.brand === b.brand) s += 1.5
  if (a.kva && b.kva) s += 3 * Math.exp(-2 * Math.abs(Math.log(a.kva / b.kva)))
  if (a.price && b.price) s += 1.5 * Math.exp(-Math.abs(Math.log(a.price / b.price)))
  return s
}
