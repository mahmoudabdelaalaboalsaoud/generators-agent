'use client'
import { useState } from 'react'
const N = (v, f) => <input className="st-in" type="number" min="0" value={v} onChange={e => f(Number(e.target.value) || 0)} />
const fmt = n => Math.round(n).toLocaleString('en')
export default function Rent() {
  const [P, setP] = useState(500000), [res, setRes] = useState(40), [yrs, setYrs] = useState(5), [ir, setIr] = useState(10), [mt, setMt] = useState(5)
  const [h, setH] = useState(600), [lph, setLph] = useState(12), [fp, setFp] = useState(0), [R, setR] = useState(5000), [d, setD] = useState(8)
  const F = P * (1 - res / 100) / (yrs || 1) + P * ir / 100 + P * mt / 100
  const fuel = lph * fp, perHour = R / (d || 1), own = F + h * fuel, rent = h * perHour
  const be = perHour > fuel ? F / (perHour - fuel) : null
  return (
    <div>
      <div className="row2"><span>سعر الشراء (جنيه)</span>{N(P, setP)}</div>
      <div className="row2"><span>قيمة إعادة البيع %</span>{N(res, setRes)}</div>
      <div className="row2"><span>عمر الاستخدام (سنوات)</span>{N(yrs, setYrs)}</div>
      <div className="row2"><span>تكلفة المال سنويًا %</span>{N(ir, setIr)}</div>
      <div className="row2"><span>الصيانة سنويًا % من السعر</span>{N(mt, setMt)}</div>
      <div className="row2"><span>ساعات التشغيل سنويًا</span>{N(h, setH)}</div>
      <div className="row2"><span>استهلاك الوقود (لتر/ساعة)</span>{N(lph, setLph)}</div>
      <div className="row2"><span>سعر لتر الوقود</span>{N(fp, setFp)}</div>
      <div className="row2"><span>إيجار اليوم (جنيه)</span>{N(R, setR)}</div>
      <div className="row2"><span>ساعات التشغيل في يوم الإيجار</span>{N(d, setD)}</div>
      <div className="res">
        <div>تكلفة الملكية السنوية: <b>{fmt(own)} جنيه</b></div>
        <div>تكلفة الإيجار لنفس الساعات: <b>{fmt(rent)} جنيه</b> (الوقود على المستأجر غالبًا، تأكد من الاتفاق)</div>
        <h2>{own < rent ? 'الشراء أوفر عند هذه الساعات' : 'الإيجار أوفر عند هذه الساعات'}</h2>
        {be ? <div>نقطة التعادل: <b>{fmt(be)} ساعة/سنة</b> (فوقها الشراء أوفر)</div> : <div>الإيجار أرخص من تكلفة التشغيل وحدها، لذا لا توجد نقطة تعادل.</div>}
      </div>
    </div>
  )
}
