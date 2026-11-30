'use client'
import { useState } from 'react'
export default function Reveal({ phone }) {
  const [on, setOn] = useState(false)
  const p = String(phone || '')
  if (!on) return <button className="pbtn" onClick={() => setOn(true)}>📞 اظهر رقم التليفون</button>
  return <div className="chips" style={{ justifyContent: 'flex-start' }}><a className="chip on" href={'tel:' + p}>📞 {p}</a><a className="chip" href={'https://wa.me/20' + p.replace(/^0/, '')} target="_blank" rel="noopener">واتساب</a></div>
}
