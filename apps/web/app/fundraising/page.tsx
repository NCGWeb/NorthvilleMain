import type { Metadata } from "next";
import { ImageIcon, UserRound } from "lucide-react";
import { Section, SectionHead, WRAP, buttonClass } from "../_components/ui";
import { CallbackDialog, CallbackForm } from "./CallbackForm";
import { ABOUT, CONTACT, FAQS, HERO, LOGO_ROWS, MEETINGS, NAV, PHONE, SERVICES, STATS, TEAM, TESTIMONIALS } from "./content";

// Private preview: kept out of search engines until approved.
export const metadata: Metadata = { title: "Fundraising support", robots: { index: false, follow: false } };

const Callback = ({ variant }: { variant: "royal" | "primary" }) => (
  <a href="#contact" data-callback className={buttonClass(variant, "lg")}>{HERO.cta}</a>
);

function Logos({ label, count }: { label: string; count: number }) {
  return (
    <ul className="grid grid-cols-3 gap-px border border-line bg-line sm:grid-cols-4 md:grid-cols-6">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="grid h-20 place-items-center bg-white px-2 text-center font-sans text-xs text-muted">{label}</li>
      ))}
    </ul>
  );
}

export default function Fundraising() {
  const [investors, ...partners] = LOGO_ROWS;
  return (
    <>
      <section className="mesh pt-16 text-white">
        <div className={`${WRAP} grid items-center gap-10 py-16 md:grid-cols-2 md:py-24`}>
          <div className="hero-in">
            <h1 className="text-[2.25rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem]">{HERO.heading}</h1>
            <p className="mt-5 text-lg text-white/80">{HERO.intro}</p>
            <div className="mt-8"><Callback variant="royal" /></div>
          </div>
          <div className="grid aspect-video place-items-center border border-white/25 bg-white/5 font-sans text-sm text-white/70">
            <span className="flex flex-col items-center gap-3"><ImageIcon size={32} aria-hidden />{HERO.media}</span>
          </div>
        </div>
      </section>

      <div className="border-b border-line bg-white">
        <div className={`${WRAP} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3 font-sans text-sm`}>
          <nav aria-label="On this page" className="flex flex-wrap gap-x-5 gap-y-1">
            {NAV.map((l) => <a key={l.href} href={l.href} className="link-u font-medium text-navy">{l.label}</a>)}
          </nav>
          <span className="font-semibold text-navy">{PHONE}</span>
        </div>
      </div>

      <Section>
        <SectionHead heading={investors!.heading} />
        <Logos label={investors!.label} count={investors!.count} />
      </Section>

      <Section tone="mist">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 text-center md:grid-cols-3">
          {STATS.map((s) => (
            <div key={s} className="flex flex-col-reverse">
              <dt className="mt-2 text-sm text-muted">{s}</dt>
              <dd className="font-sans text-2xl font-semibold text-royal">Coming soon</dd>
            </div>
          ))}
        </dl>
      </Section>

      {partners.map((row) => (
        <Section key={row.heading} className="border-b border-line">
          <SectionHead heading={row.heading} />
          <Logos label={row.label} count={row.count} />
        </Section>
      ))}

      <Section id="services" tone="mist">
        <SectionHead heading="Our services" />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <li key={s.name} className="border-t-2 border-royal pt-4">
              <h3 className="text-lg text-navy">{s.name}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead heading="Testimonials" />
        <ul className="grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((n) => (
            <li key={n} className="border-t border-line pt-5">
              <p className="text-lg text-muted">[Client testimonial {n}]</p>
              <p className="mt-4 font-sans text-sm font-semibold text-navy">[Name, company]</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist">
        <SectionHead heading="Our success stories" intro="Success stories are coming soon." />
        <Callback variant="primary" />
      </Section>

      <Section id="investor-meetings">
        <SectionHead heading={MEETINGS.heading} intro={MEETINGS.intro} />
        <Logos label="Investor logo" count={MEETINGS.logos} />
      </Section>

      <Section id="about" tone="mist">
        <SectionHead heading={ABOUT.heading} />
        <div className="max-w-2xl space-y-4 text-muted">{ABOUT.text.map((p) => <p key={p}>{p}</p>)}</div>
        <h3 className="mb-6 mt-12 text-2xl text-navy">{ABOUT.teamHeading}</h3>
        <ul className="grid gap-6 sm:grid-cols-3">
          {TEAM.map((n) => (
            <li key={n}>
              <div className="grid aspect-square place-items-center bg-navy text-white/50"><UserRound size={48} aria-hidden /></div>
              <p className="mt-3 font-sans font-semibold text-navy">[Team member name]</p>
              <p className="text-sm text-muted">[Role]</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="faqs">
        <SectionHead heading="Frequently asked questions" />
        <div className="max-w-3xl border-b border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="border-t border-line py-4">
              <summary className="cursor-pointer font-semibold text-navy">{f.q}</summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="contact" tone="mist">
        <div className="mx-auto max-w-xl">
          <SectionHead heading={CONTACT.heading} intro={CONTACT.intro} center />
          <CallbackForm idPrefix="contact" />
          <p className="mt-4 text-center font-sans text-sm text-muted">Phone: {PHONE}</p>
        </div>
      </Section>

      <CallbackDialog />
    </>
  );
}
