type Props = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function PageHero({ eyebrow, title, description }: Props) {
  return (
    <section className="bg-navy py-16 text-white sm:py-20">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-orange">
          {eyebrow}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
