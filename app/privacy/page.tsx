import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${SITE.legalName} handles personal information.`,
};

/**
 * This page must be a permanent, publicly reachable URL: App Store Connect
 * app metadata and TestFlight external testing both require one, and Apple's
 * Organization Verification check rejects placeholder copy outright.
 *
 * The statements below describe minimal, local-first data handling. They are
 * commitments, not guesses, so if an application's behaviour ever diverges
 * from this page, change the application or change this page.
 */
export default function Privacy() {
  const mailto = (
    <a
      href={`mailto:${SITE.supportEmail}`}
      className="text-platinum underline decoration-smoke-800 underline-offset-4 transition-colors duration-200 hover:decoration-signal"
    >
      {SITE.supportEmail}
    </a>
  );

  return (
    <PageShell
      title="Privacy"
      intro={`How ${SITE.legalName} handles personal information across our websites and applications.`}
    >
      <div className="space-y-10 text-silver">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-steel">
          Effective {SITE.privacyEffective}
        </p>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            Scope
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            This policy applies to the websites and mobile applications
            published by {SITE.legalName}, a corporation registered in{" "}
            {SITE.incorporatedIn}. It covers Astrocurious and the Astro Report
            Generator.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Kaira is still in development, is not available to the public, and
            holds no user data. This policy will be extended to cover it
            before it launches.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            What we collect and why
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Our applications calculate astrological charts. Doing that
            requires the birth date, birth time, and birth location you enter.
            We use that information to produce the chart, the reading, or the
            profile you asked for.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Where an application uses accounts, we also hold the email address
            you sign up with, the display name you choose, and whether your
            subscription is active.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Birth data is personal information, and we treat it that way. We
            do not use it for advertising, and we do not sell it.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            How your information is stored
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            The birth data you enter is stored in a database we control,
            hosted on Supabase. In both applications we ask for your consent
            before storing it, and we store it so that your charts and
            readings are there when you come back to them.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            That database uses row-level security, which means the database
            itself enforces who can read each record rather than relying on
            the application to remember. Your rows are reachable by you, and
            by the people you have chosen to share with.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            We run no third-party advertising networks and no third-party
            behavioural tracking in our applications or on this site. There
            are no advertising identifiers and no cross-site trackers.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            Sharing in Astrocurious
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Astrocurious is a social application. You save your own birth
            chart, and you connect with other people by invitation. Comparing
            charts is the core function of the app rather than an optional
            extra.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            What a connection sees is the result of comparing your chart with
            theirs, not your chart itself. Your own birth record, including
            your birth time and birthplace, stays readable only by you. The
            database enforces that with row-level security rather than
            relying on the application to remember.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            You can also create private profiles for people who are not
            members, using birth details you enter yourself. Those profiles
            are visible only to you. Please enter someone else&rsquo;s birth
            details only when they are happy for you to do so.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            If you choose to join the contact directory so that people who
            already know you can find you, we store a one-way hash of your
            contact detail rather than the detail itself. Joining the
            directory is optional, and we do not hold a copy of your contacts.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Charts you place in a shared group are visible to the members of
            that group. Nothing in Astrocurious is published to the open
            internet. Someone holding an invitation link can see only the name
            of the person who invited them and whether the invitation is still
            open.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            Third parties
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            We do not share your personal information with third parties for
            their own purposes. We do not sell it, rent it, or trade it.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            We do rely on service providers who handle data on our behalf and
            under our instructions. Our database is hosted on Supabase, which
            stores the information described above so that we can operate the
            applications. Supabase does not use your information for its own
            purposes.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Subscriptions bought through an app store are handled by
            RevenueCat, which tells us whether your subscription is active.
            RevenueCat receives an account identifier and the purchase
            information needed to check that, and does not receive your birth
            data.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            The Astro Report Generator writes its readings using a large
            language model provided by Anthropic. The chart information needed
            to write your reading is sent to Anthropic&rsquo;s API, and the
            written text is returned to us. Anthropic processes that
            information in order to produce the reading and does not use it
            for its own purposes.
          </p>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Applications distributed through the Apple App Store and TestFlight
            are subject to Apple&rsquo;s own diagnostics. If you have agreed to
            share crash and usage diagnostics with developers in your device
            settings, Apple may provide us with aggregated crash reports and
            performance data. That data comes to us from Apple, is not linked
            by us to your identity, and is used only to fix defects.
            Apple&rsquo;s handling of it is governed by Apple&rsquo;s privacy
            policy.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            Your choices
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            You can ask us for a copy of any personal information we hold about
            you, ask us to correct it, or ask us to delete it. Write to{" "}
            {mailto} and we will respond. You can also stop sharing diagnostics
            with developers at any time in your device settings.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            Children
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            Our applications are not directed to children under 13, and we do
            not knowingly collect personal information from them. If you
            believe a child has given us personal information, write to{" "}
            {mailto} and we will delete it.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            Changes to this policy
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            If this policy changes, we will revise the effective date at the
            top of this page.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-light tracking-[-0.01em] text-platinum">
            Contact
          </h2>
          <p className="mt-4 max-w-[62ch] leading-relaxed">
            {SITE.legalName}, {SITE.incorporatedIn}. Questions about this
            policy go to {mailto}.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
