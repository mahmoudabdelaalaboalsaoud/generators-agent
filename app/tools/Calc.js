'use client'
import { useState } from 'react'
import Link from 'next/link'
const STD = [10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 125, 150, 200, 250, 300, 400, 500, 650, 800, 1000]
const A = [['تكييف 1.5 حصان', 1400, 3], ['تكييف 2.25 حصان', 2100, 3], ['ثلاجة', 300, 3], ['فريزر', 350, 3], ['غسالة أوتوماتيك', 500, 2.5], ['مضخة مياه', 750, 3], ['سخان كهرباء', 2000, 1], ['مكواة', 1500, 1], ['ميكروويف', 1200, 1], ['تلفزيون', 120, 1], ['مروحة', 70, 1.5], ['لمبة LED', 10, 1]]
export default function Calc() {
  const [rows, setRows] = useState(A.map(([n, w, m]) => ({ n, w, m, q: 0 })))
  const [pf, setPf] = useState(0.8), [mg, setMg] = useState(25), [dv, setDv] = useState(100)
  const set = (i, k, v) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: Number(v) || 0 } : r)))
  const on = rows.filter(r => r.q > 0)
  const run = on.reduce((s, r) => s + r.w * r.q, 0) / 1000 * (dv / 100)
  const extra = on.reduce((m, r) => Math.max(m, r.w * (r.m - 1) / 1000), 0)
  const kvaRun = run / (pf || 0.8) * (1 + mg / 100), kvaStart = (run + extra) / (pf || 0.8) / 1.5
  const need = Math.max(kvaRun, kvaStart)
  const size = STD.find(x => x >= need) || Math.ceil(need / 100) * 100
  return (
    <div>
      {rows.map((r, i) => (
        <div className="row2" key={r.n}>
          <span>{r.n}</span>
          <input className="st-in" type="number" min="0" value={r.w} onChange={e => set(i, 'w', e.target.value)} aria-label={'وات ' + r.n} />
          <input className="st-in" type="number" min="0" value={r.q} onChange={e => set(i, 'q', e.target.value)} aria-label={'عدد ' + r.n} />
        </div>
      ))}
      <p className="art-meta">العمود الأول: القدرة بالوات (عدّلها من ملصق جهازك)، والتاني: العدد.</p>
      <div className="row2"><span>معامل القدرة</span><input className="st-in" type="number" step="0.05" value={pf} onChange={e => setPf(Number(e.target.value))} /></div>
      <div className="row2"><span>هامش الأمان %</span><input className="st-in" type="number" value={mg} onChange={e => setMg(Number(e.target.value) || 0)} /></div>
      <div className="row2"><span>نسبة التشغيل المتزامن %</span><input className="st-in" type="number" value={dv} onChange={e => setDv(Number(e.target.value) || 0)} /></div>
      {on.length > 0 && (
        <div className="res">
          <div>حمل التشغيل: <b>{run.toFixed(2)} كيلو وات</b></div>
          <div>ذروة بدء أكبر محرك: <b>{(run + extra).toFixed(2)} كيلو وات</b></div>
          <div>القدرة المطلوبة: <b>{need.toFixed(1)} KVA</b> ({kvaStart > kvaRun ? 'محكومة ببدء المحرك' : 'محكومة بحمل التشغيل'})</div>
          <h2>المقاس المقترح: {size} KVA</h2>
          {STD.includes(size) && <Link href={'/generators/size/' + size}>شوف مولدات {size} KVA المعروضة ←</Link>}
        </div>
      )}
    </div>
  )
}
