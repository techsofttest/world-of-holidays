export function SectionHeading({
  title,
  description,
  light = false,
  centered = true,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : "text-left"}`}>
      <h2
        className={`serif text-balance text-xl font-semibold leading-[1.08] tracking-tight sm:text-2xl lg:text-3xl ${
          light ? "text-white" : "text-brand-deep"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-xl text-base leading-7 sm:text-lg ${
            centered ? "mx-auto" : ""
          } ${
            light ? "text-white/90" : "text-[#4A5C6D]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
