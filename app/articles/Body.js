const inline = s => s.split('**').map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : x))
export default function Body({ text }) {
  return text.trim().split(/\n\n+/).map((b, i) => {
    if (b.startsWith('## ')) return <h2 key={i}>{b.slice(3)}</h2>
    const ls = b.split('\n')
    if (ls.every(l => l.startsWith('- '))) return <ul key={i}>{ls.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>
    return <p key={i}>{inline(b)}</p>
  })
}
