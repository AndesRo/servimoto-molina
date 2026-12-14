export default function SectionHeading({ eyebrow, title, text, id, light = false }) {
  return (
    <div className={`section-heading ${light ? 'section-heading--light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}
