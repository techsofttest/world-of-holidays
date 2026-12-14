export function SectionHeading({
  title,
  description,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2
        className={`serif text-balance text-xl font-semibold leading-[1.08] tracking-tight sm:text-2xl lg:text-3xl ${
          light ? "text-white" : "text-brand-deep"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mx-auto mt-4 max-w-xl text-base leading-7 sm:text-lg ${
            light ? "text-white/90" : "text-[#4A5C6D]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
