import { createClient } from '@supabase/supabase-js'
export const maxDuration = 60
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const sec = (t, k, next) => (t.match(new RegExp(k + ':\\s*([\\s\\S]*?)(?=\\n(?:' + next + '):|$)')) || [, ''])[1].trim()

export async function POST(req) {
  const token = (req.headers.get('authorization') || '').replace('Bearer ', '')
  const { data } = await db.auth.getUser(token)
  const user = data?.user
  if (!user) return Response.json({ error: 'سجّل دخول' }, { status: 401 })
  const { data: p } = await db.from('profiles').select('role').eq('id', user.id).maybeSingle()
  if (p?.role !== 'admin') return Response.json({ error: 'للأدمن فقط' }, { status: 403 })
  const { topic } = await req.json()
  const prompt = `اكتب مقالًا عربيًا مفيدًا ودقيقًا عن: «${topic}» لموقع بيع وإيجار المولدات الكهربائية في مصر. ابحث أولًا في مصادر موثوقة (جهات رسمية، شركات مصنّعة، مراجع هندسية). أعد صياغة المعلومات بأسلوبك دون نسخ، ولا تخترع أرقامًا؛ وما لا تتأكد منه اذكره كتقدير أو لا تذكره. 600 إلى 900 كلمة، بعربية فصحى مبسطة.
أخرج بالشكل التالي بالضبط وبهذه الكلمات المفتاحية في أول كل قسم:
العنوان: (حتى 60 حرفًا)
الوصف: (من 100 إلى 155 حرفًا)
الكلمات: (6 كلمات مفصولة بفواصل)
النص:
(فقرات مفصولة بسطر فاضي. العناوين الفرعية تبدأ بـ ## والنقاط بـ - ، والغامق بين ** **)
الأسئلة:
(3 أسئلة، كل سطر: السؤال | الإجابة)`
  const models = [...new Set([process.env.MODEL, 'gemini-3.7-flash', 'gemini-3.8-flash'].filter(Boolean))]
  for (const m of models) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
        method: 'POST', headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY, 'content-type': 'application/json' },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], tools: [{ google_search: {} }] }), signal: AbortSignal.timeout(50000),
      })
      if (!r.ok) continue
      const j = await r.json(), c = j.candidates?.[0]
      const t = (c?.content?.parts || []).filter(x => x.text && !x.thought).map(x => x.text).join('')
      if (!t) continue
      const N = 'العنوان|الوصف|الكلمات|النص|الأسئلة'
      const sources = (c?.groundingMetadata?.groundingChunks || []).map(x => x.web).filter(Boolean).slice(0, 6).map(w => ({ title: w.title || 'مصدر', url: w.uri }))
      return Response.json({
        title: sec(t, 'العنوان', N), description: sec(t, 'الوصف', N), keywords: sec(t, 'الكلمات', N).split(/[,،]/).map(x => x.trim()).filter(Boolean),
        body: sec(t, 'النص', N), faq: sec(t, 'الأسئلة', N).split('\n').map(l => l.split('|').map(x => x.trim())).filter(a => a[0] && a[1]).map(([q, a]) => ({ q, a })), sources,
      })
    } catch {}
  }
  return Response.json({ error: 'تعذّر توليد المسودة الآن، جرّب بعد قليل' }, { status: 502 })
}
