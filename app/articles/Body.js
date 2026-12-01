import Link from 'next/link'

const inline = s => s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((x, i) => {
  let m = x.match(/^\*\*([^*]+)\*\*$/)
  if (m) return <strong key={i}>{m[1]}</strong>
  m = x.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
  if (m) return m[2].startsWith('/') ? <Link key={i} href={m[2]}>{m[1]}</Link> : <a key={i} href={m[2]} rel="noopener noreferrer">{m[1]}</a>
  return x
})

export default function Body({ text }) {
  return text.trim().split(/\n\n+/).map((b, i) => {
    if (b.startsWith('## ')) return <h2 key={i}>{b.slice(3)}</h2>
    const ls = b.split('\n')
    if (ls.every(l => l.startsWith('- '))) return <ul key={i}>{ls.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>
    return <p key={i}>{inline(b)}</p>
  })
}
