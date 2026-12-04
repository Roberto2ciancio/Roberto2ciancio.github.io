interface SectionHeadProps {
  num: string
  title: string
  note?: string
}

export default function SectionHead({ num, title, note }: SectionHeadProps) {
  return (
    <div className="sec-head">
      <span className="sec-num mono">{num}</span>
      <h2 className="sec-title">{title}</h2>
      {note && <span className="sec-note mono">{note}</span>}
    </div>
  )
}
