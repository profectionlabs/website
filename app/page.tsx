import ChartWheel from "@/components/ChartWheel";
import Reveal from "@/components/Reveal";
import Screenshot from "@/components/Screenshot";
import { APPS, SITE } from "@/lib/site";

const [featured, ...beta] = APPS;

export default function Home() {
  return (
    <>
      <section className="falloff relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden px-6 pb-16 pt-6 sm:px-10 lg:px-16">
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-10">
          <div className="relative z-10 order-2 lg:order-1">
            <Reveal>
              <h1 className="font-display text-[2.9rem] font-light leading-[1.03] tracking-[-0.03em] text-platinum sm:text-6xl lg:text-[4.4rem]">
                Tools for
                <br />
                astrologers
                <span className="text-signal">.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-[40ch] text-base leading-relaxed text-silver sm:text-lg">
                Modern software for practicing astrologers. Built on current
                frameworks, not decades-old scaffolding.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <a
                href="#apps"
                className="mt-10 inline-block font-mono text-[0.7rem] uppercase tracking-[0.22em] text-steel transition-colors duration-200 hover:text-platinum"
              >
                Three apps in progress
              </a>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-[32rem]">
              <ChartWheel className="w-full" />
            </div>
          </div>
        </div>
      </section>

      <section
        id="apps"
        className="relative border-t border-smoke-800 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
      >
        <div className="mx-auto w-full max-w-[1400px]">
          <Reveal>
            <h2 className="max-w-[20ch] font-display text-[2rem] font-light leading-[1.1] tracking-[-0.02em] text-platinum sm:text-[2.6rem]">
              What we are building
            </h2>
          </Reveal>

          {/* The shipped app leads, at a scale the two in testing do not get.
              Status is the hierarchy here, so the layout carries it. */}
          <Reveal delay={0.1}>
            <article className="mt-14 grid items-center gap-10 border-t border-smoke-800 pt-14 sm:mt-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
              <Screenshot
                src={featured.screenshot}
                alt={featured.alt}
                shape={featured.shape}
                priority
                sizes="(max-width: 1024px) 90vw, 740px"
                className={
                  featured.shape === "phone"
                    ? "mx-auto w-full max-w-[13rem] lg:mx-0"
                    : "w-full"
                }
              />

              <div>
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.68rem] uppercase tracking-[0.22em]">
                  <span className="text-signal">Live</span>
                  <span className="text-steel">{featured.platform}</span>
                </p>
                <h3 className="mt-4 font-display text-[1.75rem] font-light leading-tight tracking-[-0.02em] text-platinum sm:text-[2.1rem]">
                  {featured.name}
                </h3>
                <p className="mt-4 max-w-[46ch] leading-relaxed text-silver">
                  Written reports generated from a chart. In use today at{" "}
                  <a
                    href={SITE.intendedPath.url}
                    className="text-platinum underline decoration-smoke-800 underline-offset-4 transition-colors duration-200 hover:decoration-signal"
                  >
                    {SITE.intendedPath.name}
                  </a>
                  .
                </p>
              </div>
            </article>
          </Reveal>

          <div className="mt-16 grid gap-12 border-t border-smoke-800 pt-14 sm:grid-cols-2 sm:gap-10 lg:gap-16">
            {beta.map((app, i) => (
              <Reveal key={app.slug} delay={0.1 + i * 0.08}>
                {/* Stacked rather than beside the copy, because the two
                    betas are different shapes: a portrait phone capture and
                    a landscape desktop one will not share a row cleanly. */}
                <article>
                  <Screenshot
                    src={app.screenshot}
                    alt={app.alt}
                    shape={app.shape}
                    sizes="(max-width: 640px) 60vw, 340px"
                    className={
                      app.shape === "phone" ? "w-[9.5rem]" : "w-full"
                    }
                  />
                  <div className="mt-7">
                    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.66rem] uppercase tracking-[0.22em] text-steel">
                      <span>In beta</span>
                      <span>{app.platform}</span>
                    </p>
                    <h3 className="mt-3 font-display text-[1.4rem] font-light leading-tight tracking-[-0.02em] text-platinum sm:text-[1.6rem]">
                      {app.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-silver">
                      {app.description}
                    </p>
                    {/* Beta builds have no public URL, so interest routes to
                        a real mailbox rather than a dead link. */}
                    <a
                      href={`mailto:${SITE.supportEmail}?subject=${encodeURIComponent(
                        `${app.name} beta interest`,
                      )}`}
                      className="mt-4 inline-block font-mono text-[0.64rem] uppercase tracking-[0.18em] text-steel underline decoration-smoke-800 underline-offset-4 transition-colors duration-200 hover:text-platinum hover:decoration-signal"
                    >
                      Ask about the beta
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
