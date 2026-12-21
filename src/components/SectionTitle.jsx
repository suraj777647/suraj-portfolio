export default function SectionTitle({ eyebrow, title, subtitle, align = 'center' }) {
  return (
    <header className={`section-title section-title--${align}`}>
      {eyebrow && <span className="section-title__eyebrow">{eyebrow}</span>}
      <h2 className="section-title__heading">{title}</h2>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
      <div className="section-title__bar" aria-hidden="true" />
    </header>
  );
}
