import Link from 'next/link'
import { fmtN } from '../lib/stats'
export default function Ads({ rows }) {
  return (
    <div className="grid">
      {rows.map(g => (
        <Link className="card" key={g.id} href={'/generator/' + g.id} style={{ textDecoration: 'none', color: 'inherit' }}>
          {g.images?.[0] ? <img src={g.images[0]} alt={g.title} width="160" height="120" loading="lazy" decoding="async" /> : <div className="ph">⚡</div>}
          <div className="cb">
            <div>{g.title}</div>
            <div className="tag">{g.deal === 'rent' ? 'إيجار' : 'بيع'}{g.kva ? ' · ' + g.kva + ' كيلو' : ''} · 📍 {g.city}</div>
            <div className="price">{fmtN(g.price)} جنيه</div>
          </div>
        </Link>
      ))}
    </div>
  )
}
