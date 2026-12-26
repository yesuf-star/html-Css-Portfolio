
interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl`}>
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
        {eyebrow}
      </p>

      <h2 className="mt-4 text-4xl font-black sm:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 leading-8 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}