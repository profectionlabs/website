import Reveal from "@/components/Reveal";

/**
 * Shared frame for the secondary pages. Keeps the measure narrow so long
 * prose stays readable, and keeps every inner page on the same rhythm.
 */
export default function PageShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="falloff relative min-h-[calc(100dvh-4rem)] px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto w-full max-w-[52rem]">
        <Reveal>
          <h1 className="font-display text-[2.3rem] font-light leading-[1.08] tracking-[-0.03em] text-platinum sm:text-[3.2rem]">
            {title}
            <span className="text-signal">.</span>
          </h1>
        </Reveal>

        {intro ? (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[55ch] text-base leading-relaxed text-silver sm:text-lg">
              {intro}
            </p>
          </Reveal>
        ) : null}

        <Reveal delay={0.18}>
          <div className="mt-14 border-t border-smoke-800 pt-12">{children}</div>
        </Reveal>
      </div>
    </section>
  );
}
