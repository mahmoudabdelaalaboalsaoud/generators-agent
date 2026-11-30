'use client'
import { useState } from 'react'
import { sb } from '../../lib/supabase'

const pairs = t => t.split('\n').map(l => l.split('|').map(x => x.trim())).filter(p => p[0] && p[1])
const HINT = 'اكتب النص هنا. للعناوين: ## عنوان — للنقاط: - نقطة — للغامق: **كلمة** — افصل الفقرات بسطر فاضي.'

export default function ArticleEditor({ arts, reload, setMsg }) {
  const [f, setF] = useState(null), [topic, setTopic] = useState(''), [busy, setBusy] = useState(false)
  const blank = { id: null, slug: '', title: '', category: 'مقالات', description: '', keywords: '', body: '', faq: '', sources: '', published: true }
  const edit = a => setF({ id: a.id, slug: a.slug, title: a.title, category: a.category || '', description: a.description || '', keywords: (a.keywords || []).join('، '), body: a.body || '', faq: (a.faq || []).map(x => x.q + ' | ' + x.a).join('\n'), sources: (a.sources || []).map(x => x.title + ' | ' + x.url).join('\n'), published: a.published })
  const set = k => e => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const draft = async () => {
    if (!topic.trim()) return setMsg('⚠️ اكتب موضوع المقال أولًا')
    setBusy(true)
    const { data: { session } } = await sb.auth.getSession()
    const r = await fetch('/api/draft', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + session.access_token }, body: JSON.stringify({ topic }) })
    const j = await r.json(); setBusy(false)
    if (j.error) return setMsg('⚠️ ' + j.error)
    setF({ ...f, title: j.title, description: j.description, keywords: j.keywords.join('، '), body: j.body, faq: j.faq.map(x => x.q + ' | ' + x.a).join('\n'), sources: j.sources.map(x => x.title + ' | ' + x.url).join('\n'), published: false })
    setMsg('✅ المسودة جاهزة. راجعها وصحّحها قبل النشر')
  }
  const save = async () => {
    if (!f.title.trim() || !f.body.trim()) return setMsg('⚠️ العنوان والنص مطلوبين')
    const slug = f.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || 'article-' + Date.now()
    const row = {
      slug, title: f.title.trim(), category: f.category.trim() || 'مقالات', description: f.description.trim(),
      keywords: f.keywords.split(/[,،]/).map(x => x.trim()).filter(Boolean),
      body: f.body, faq: pairs(f.faq).map(([q, a]) => ({ q, a })), sources: pairs(f.sources).map(([title, url]) => ({ title, url })),
      published: f.published, updated_at: new Date().toISOString(),
    }
    const { error } = f.id ? await sb.from('articles').update(row).eq('id', f.id) : await sb.from('articles').insert(row)
    setMsg(error ? '⚠️ ' + error.message : '✅ اتحفظ المقال')
    if (!error) { setF(null); reload() }
  }
  const del = async a => {
    if (!confirm('حذف «' + a.title + '» نهائيًا؟')) return
    const { error } = await sb.from('articles').delete().eq('id', a.id)
    setMsg(error ? '⚠️ ' + error.message : '✅ اتحذف المقال'); reload()
  }

  if (f) return (
    <div className="ad-box" style={{ padding: 12 }}>
      <div className="ad-btns" style={{ marginBottom: 8, justifyContent: 'stretch' }}><input className="ad-in" style={{ marginBottom: 0 }} placeholder="✨ موضوع المقال ليكتب مسودة بالبحث" value={topic} onChange={e => setTopic(e.target.value)} /><button onClick={draft} disabled={busy}>{busy ? '⏳' : '✨ مسودة'}</button></div>
      <input className="ad-in" placeholder="العنوان (حتى 60 حرف يفضّل)" value={f.title} onChange={set('title')} />
      <input className="ad-in" placeholder="الرابط بالإنجليزي، مثال: generator-rent-or-buy" value={f.slug} onChange={set('slug')} dir="ltr" />
      <input className="ad-in" placeholder="التصنيف" value={f.category} onChange={set('category')} />
      <textarea className="ad-in" rows={3} placeholder="وصف قصير يظهر في جوجل (من 80 لـ 160 حرف)" value={f.description} onChange={set('description')} />
      <input className="ad-in" placeholder="كلمات مفتاحية مفصولة بفاصلة" value={f.keywords} onChange={set('keywords')} />
      <textarea className="ad-in" rows={14} placeholder={HINT} value={f.body} onChange={set('body')} />
      <textarea className="ad-in" rows={4} placeholder={'أسئلة شائعة، سطر لكل سؤال:\nالسؤال | الإجابة'} value={f.faq} onChange={set('faq')} />
      <textarea className="ad-in" rows={3} placeholder={'المصادر، سطر لكل مصدر:\nاسم المصدر | https://...'} value={f.sources} onChange={set('sources')} dir="ltr" />
      <label><input type="checkbox" checked={f.published} onChange={set('published')} /> منشور (لو مش معلّم يتحفظ كمسودة)</label>
      <div className="ad-btns" style={{ marginTop: 10 }}>
        <button onClick={save}>💾 حفظ</button>
        <button onClick={() => setF(null)}>إلغاء</button>
      </div>
    </div>
  )

  return (
    <>
      <div className="ad-btns" style={{ marginBottom: 8 }}><button onClick={() => setF(blank)}>➕ مقال جديد</button></div>
      <div className="ad-box">
        {!arts.length && <p className="ad-h">مفيش مقالات في الداتا لسه. المقالين الأساسيين ظاهرين في الموقع من الكود.</p>}
        {arts.map(a => (
          <div className="ad-row" key={a.id}>
            <div className="t">{a.title}<span className="ad-badge">{a.published ? 'منشور' : 'مسودة'}</span><small>/articles/{a.slug}</small></div>
            <div className="ad-btns">
              <button onClick={() => edit(a)}>تعديل</button>
              <a href={'/articles/' + a.slug} target="_blank"><button>فتح</button></a>
              <button className="danger" onClick={() => del(a)}>حذف</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
