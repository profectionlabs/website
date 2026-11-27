import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { APPS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: `Support for ${SITE.name} applications.`,
};

export default function Support() {
  return (
    <PageShell
      title="Support"
      intro="Write to us and a person will answer. There is no ticket system and no bot."
    >
      <div className="space-y-10 text-silver">
        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            Get in touch
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Email{" "}
            <a
              href={`mailto:${SITE.supportEmail}`}
              className="text-platinum underline decoration-smoke-800 underline-offset-4 transition-colors duration-200 hover:decoration-signal"
            >
              {SITE.supportEmail}
            </a>
            . We aim to reply within two business days.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            It helps if you tell us which app you are writing about, what you
            were doing when the problem appeared, and what you expected to
            happen instead.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            Our applications
          </h2>
          <ul className="mt-4 space-y-3">
            {APPS.map((app) => (
              <li
                key={app.slug}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1"
              >
                <span className="text-platinum">{app.name}</span>
                <span
                  className={`font-mono text-[0.66rem] uppercase tracking-[0.2em] ${
                    app.status === "live" ? "text-signal" : "text-steel"
                  }`}
                >
                  {app.status === "live" ? "Live" : "In beta"}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            Beta testing
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Astrocurious and Kaira are in closed testing ahead of a 2027
            launch. If you are a beta tester, write to the same address and
            mention which build you are running.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
