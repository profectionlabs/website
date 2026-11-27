import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.legalName} builds software for practicing astrologers.`,
};

export default function About() {
  return (
    <PageShell
      title="About"
      intro="Profection Labs builds software for people who practice astrology."
    >
      <div className="space-y-10 text-silver">
        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            What we do
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            We build tools for astrologers: software that handles the
            calculation and the writing so the practitioner can spend their
            time on the reading. Our work is built on current frameworks
            rather than the decades-old scaffolding most astrological software
            still runs on.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Three applications are in development. One is in daily use, and
            two are in closed beta testing ahead of a 2027 launch.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            In practice
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Our report generator is in daily use at{" "}
            <a
              href={SITE.intendedPath.url}
              className="text-platinum underline decoration-smoke-800 underline-offset-4 transition-colors duration-200 hover:decoration-signal"
            >
              {SITE.intendedPath.name}
            </a>
            , a working astrological practice. Building against a real
            consulting workload is what keeps the tools honest.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            The company
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            {SITE.legalName} is a corporation registered in{" "}
            {SITE.incorporatedIn}.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            For questions about our apps, support, or anything else, write to{" "}
            <a
              href={`mailto:${SITE.supportEmail}`}
              className="text-platinum underline decoration-smoke-800 underline-offset-4 transition-colors duration-200 hover:decoration-signal"
            >
              {SITE.supportEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </PageShell>
  );
}
