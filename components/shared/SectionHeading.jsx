export default function SectionHeading({
  title,
  subtitle,
  align = "left",
}) {
  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left"}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">{title}</h2>
      <div className={`h-1 w-20 bg-primary ${align === "center" ? "mx-auto" : align === "right" ? "ml-auto" : ""} mb-4 rounded`}></div>
      {subtitle && <p className="text-lg text-text-muted max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}
