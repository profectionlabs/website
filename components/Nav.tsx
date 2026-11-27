import Link from "next/link";
import { NAV, SITE } from "@/lib/site";

/**
 * One line at every width. The label set is small enough that it never needs
 * to collapse to a menu, so there is no hamburger and no client JavaScript.
 */
export default function Nav() {
  return (
    <header className="relative z-20">
      <nav className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-4 px-6 sm:gap-6 sm:px-10 lg:px-16">
        <Link
          href="/"
          className="whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.18em] text-steel transition-colors duration-200 hover:text-platinum sm:text-[0.7rem] sm:tracking-[0.28em]"
        >
          {/* Verbatim legal entity, required in the header for Apple's
              Organization Verification check. */}
          {SITE.legalName}
        </Link>

        <ul className="flex items-center gap-4 sm:gap-7">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.12em] text-steel transition-colors duration-200 hover:text-platinum sm:text-[0.68rem] sm:tracking-[0.18em]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
