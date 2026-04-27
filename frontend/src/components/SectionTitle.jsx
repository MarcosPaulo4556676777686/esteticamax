export function SectionTitle({ eyebrow, title, description, align = "left" }) {
  const alignment = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl";

  return (
    <div className={alignment}>
      <span className={align === "center" ? "eyebrow justify-center" : "eyebrow"}>{eyebrow}</span>
      <h2 className="font-display text-4xl leading-none text-wine sm:text-5xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-taupe sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
