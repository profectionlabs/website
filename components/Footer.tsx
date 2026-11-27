import Link from "next/link";
import { NAV, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-smoke-800">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
        <div>
          {/* Apple's Organization Verification team matches this string
              against the Certificate of Incorporation and the D-U-N-S
              record character for character. Do not reword it. */}
          <p className="text-sm text-silver">{SITE.copyright}</p>
          <p className="mt-2 text-sm text-steel">
            Incorporated in {SITE.incorporatedIn}.
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-5">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-steel transition-colors duration-200 hover:text-platinum"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${SITE.supportEmail}`}
              className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-steel transition-colors duration-200 hover:text-platinum"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
