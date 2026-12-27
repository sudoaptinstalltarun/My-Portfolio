export function SectionHeading({
  title,
  number,
  subtitle,
}: {
  title: string;
  number: string;
  subtitle?: string;
  alignment?: string;
}) {
  return (
    <header className="chapter">
      <span className="caption">
        {number} / {subtitle}
      </span>
      <h2>{title}</h2>
    </header>
  );
}
