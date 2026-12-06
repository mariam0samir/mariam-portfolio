const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
// "2025-01" / "1/2025" / "01-2025" → "Jan 2025"; anything else stays as written
export function monthLabel(v) {
  const t = String(v || '').trim()
  let m = t.match(/^(\d{4})[-/.](\d{1,2})$/)
  if (m) return `${MONTHS[+m[2] - 1] || ''} ${m[1]}`.trim()
  m = t.match(/^(\d{1,2})[-/.](\d{4})$/)
  if (m) return `${MONTHS[+m[1] - 1] || ''} ${m[2]}`.trim()
  return t
}
const points = (txt) => String(txt || '').split(/\n+/).map((l) => l.replace(/^\s*[-•*●]\s*/, '').trim()).filter(Boolean)

export default function Experience({ items }) {
  return (
    <section className="sec" id="experience">
      <div className="wrap narrow">
        <header className="sec-head">
          <p className="eyebrow">Training &amp; development</p>
          <h2 className="sec-title">Experience</h2>
          <p className="sec-sub">The path so far, most recent first.</p>
        </header>
        <ol className="tl">
          {items.map((e) => {
            const year = (e.end_label || e.start_label || '').match(/\d{4}/)?.[0] || (e.end_label ? '' : 'Now')
            return (
              <li key={e.id}>
                <span className="tl-year">{year}</span>
                <span className="tl-dot" aria-hidden="true" />
                <article className="card tl-card">
                  <h3>{e.role}</h3>
                  <p className="tl-meta">
                    {[e.company, e.location].filter(Boolean).join(', ')}
                    {(e.start_label || e.end_label) && <> · {monthLabel(e.start_label)}{e.start_label && ' — '}{monthLabel(e.end_label) || 'Present'}</>}
                  </p>
                  {points(e.description).length > 1
                    ? <ul className="tl-points">{points(e.description).map((x, k) => <li key={k}>{x}</li>)}</ul>
                    : e.description && <p className="tl-desc">{e.description}</p>}
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
