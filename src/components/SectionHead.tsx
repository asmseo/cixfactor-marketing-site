interface SectionHeadProps {
  eyebrow: string
  title: string
  sub?: string
}

export default function SectionHead({ eyebrow, title, sub }: SectionHeadProps) {
  return (
    <div className="section-head">
      <div className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</div>
      <h2 className="display display-md">{title}</h2>
      {sub && <p className="lede">{sub}</p>}
    </div>
  )
}
