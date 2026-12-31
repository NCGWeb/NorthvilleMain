import type { Metadata } from "next";
import Image from "next/image";
import { ImageIcon, UserRound } from "lucide-react";
import { getSettings } from "@northville/core";
import { WRAP } from "../_components/ui";
import { CallbackDialog, CallbackForm } from "./CallbackForm";
import { ABOUT, CONTACT, FAQS, HERO, LOGO_ROWS, MEETINGS, NAV, PHONE, SERVICES, STATS, TEAM, TESTIMONIALS } from "./content";

// Private preview: kept out of search engines until approved.
export const metadata: Metadata = { title: "Fundraising support", robots: { index: false, follow: false } };

const PILL = "inline-block rounded-full bg-[#0866f5] font-sans font-bold text-white hover:bg-[#0553cc]";

const Callback = ({ small }: { small?: boolean }) => (
  <a href="#contact" data-callback className={`${PILL} ${small ? "px-5 py-2.5 text-sm" : "px-12 py-4 text-lg"}`}>{HERO.cta}</a>
);

function Band({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`${WRAP} scroll-mt-28 py-12 md:py-16`}>
      <h2 className="mb-8 text-center text-[1.75rem] text-black sm:text-[2rem]">{title}</h2>
      {children}
    </section>
  );
}

function Logos({ label, count }: { label: string; count: number }) {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="grid h-24 place-items-center rounded-xl border border-line px-2 text-center font-sans text-xs text-muted">{label}</li>
      ))}
    </ul>
  );
}

export default async function Fundraising() {
  const s = await getSettings();
  // The Northville logo file is white, so it is darkened to sit on this white page.
  const logo = s.general.logo ? <Image src={s.general.logo} alt={s.general.siteName} width={983} height={197} priority className="h-9 w-auto brightness-0 md:h-11" /> : <span className="font-sans font-bold">{s.general.siteName}</span>;
  const [portfolio, ...partners] = LOGO_ROWS;

  return (
    <>
      {/* This page has its own white header and footer, so the main site's are hidden while it is open. */}
      <style>{`body>header,body>footer,body>div[style*="--nv-gold"]{display:none}`}</style>

      <header id="top" className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 md:px-8 md:py-5">
          {logo}
          <nav aria-label="Page" className="order-last flex w-full gap-6 overflow-x-auto whitespace-nowrap font-sans text-sm font-semibold text-black lg:order-none lg:w-auto lg:text-base">
            {NAV.map((l) => <a key={l.href} href={l.href} className="py-1 hover:text-[#0866f5]">{l.label}</a>)}
          </nav>
          <div className="flex items-center gap-5">
            <span className="hidden font-sans font-bold text-black md:block">{PHONE}</span>
            <Callback small />
          </div>
        </div>
      </header>

      <section className={`${WRAP} grid items-center gap-10 py-10 md:grid-cols-2 md:py-20`}>
        <div>
          <h1 className="text-[2.5rem] font-bold leading-[1.15] text-black sm:text-5xl lg:text-[3.5rem]">{HERO.heading}</h1>
          <p className="mt-6 font-sans text-lg text-muted">{HERO.intro}</p>
          <div className="mt-6"><Callback /></div>
          <p className="mt-4 font-sans font-bold text-black md:hidden">{PHONE}</p>
        </div>
        <figure>
          <div className="grid aspect-video place-items-center bg-[#111] font-sans text-sm text-white/70">
            <span className="flex flex-col items-center gap-3"><ImageIcon size={32} aria-hidden />{HERO.media}</span>
          </div>
          <figcaption className="mt-6 text-center text-lg text-black">{HERO.caption}</figcaption>
        </figure>
      </section>

      <section className={`${WRAP} py-8`}>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 text-center md:grid-cols-3">
          {STATS.map((x) => (
            <div key={x.label} className="flex flex-col-reverse">
              <dt className="mt-2 font-sans font-medium text-[#0866f5]">{x.label}</dt>
              <dd className="font-sans text-2xl font-bold text-black">{x.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Band title={portfolio!.heading}><Logos label={portfolio!.label} count={portfolio!.count} /></Band>
      {partners.map((row) => (
        <Band key={row.heading} title={row.heading}><Logos label={row.label} count={row.count} /></Band>
      ))}

      <Band id="services" title="Our Services">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((x) => (
            <li key={x.name} className="rounded-xl border border-line p-6 text-center">
              <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-mist text-[#0866f5]"><ImageIcon size={22} aria-hidden /></span>
              <h3 className="text-lg text-black">{x.name}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-muted">{x.text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band title="Testimonials">
        <ul className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((n) => (
            <li key={n} className="rounded-xl bg-mist p-6 text-center">
              <p className="text-lg text-muted">[Client testimonial {n}]</p>
              <p className="mt-4 font-sans text-sm font-semibold text-black">[Name, company]</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band title="Our Success Stories">
        <p className="text-center text-muted">Success stories are coming soon.</p>
      </Band>

      <Band id="faqs" title="Frequently Asked Questions">
        <div className="mx-auto max-w-3xl border-b border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="border-t border-line py-4">
              <summary className="cursor-pointer font-semibold text-black">{f.q}</summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Band>

      <Band id="investor-meetings" title={MEETINGS.heading}>
        <p className="mx-auto mb-8 max-w-2xl text-center text-muted">{MEETINGS.intro}</p>
        <Logos label="Investor logo" count={MEETINGS.logos} />
      </Band>

      <Band id="about" title={ABOUT.heading}>
        <div className="mx-auto max-w-2xl space-y-4 text-center text-muted">{ABOUT.text.map((p) => <p key={p}>{p}</p>)}</div>
        <h3 className="mb-6 mt-12 text-center text-2xl text-black">{ABOUT.teamHeading}</h3>
        <ul className="mx-auto grid max-w-3xl gap-6 text-center sm:grid-cols-3">
          {TEAM.map((n) => (
            <li key={n}>
              <div className="mx-auto grid h-40 w-40 place-items-center rounded-full bg-mist text-muted"><UserRound size={48} aria-hidden /></div>
              <p className="mt-3 font-sans font-semibold text-black">[Team member name]</p>
              <p className="text-sm text-muted">[Role]</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band id="contact" title={CONTACT.heading}>
        <div className="mx-auto max-w-xl">
          <p className="mb-6 text-center text-muted">{CONTACT.intro}</p>
          <CallbackForm idPrefix="contact" />
        </div>
      </Band>

      <div className="mt-8 border-t border-line bg-mist font-sans text-sm text-ink">
        <div className={`${WRAP} grid gap-8 py-12 sm:grid-cols-2 md:grid-cols-4`}>
          <div>{logo}</div>
          <ul className="space-y-2">
            <li className="font-bold">Services</li>
            {SERVICES.map((x) => <li key={x.name}><a href="#services">{x.name}</a></li>)}
          </ul>
          <ul className="space-y-2">
            <li className="font-bold">Others</li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#investor-meetings">Investor Meetings</a></li>
            <li><a href="#faqs">FAQs</a></li>
            <li><a href="/">{s.general.siteName}</a></li>
          </ul>
          <ul className="space-y-2">
            <li className="font-bold">Contact Us</li>
            <li><a href={`mailto:${s.contact.email}`} className="break-words">{s.contact.email}</a></li>
            <li>{PHONE}</li>
          </ul>
        </div>
        <p className="border-t border-line py-4 text-center text-muted">© {new Date().getFullYear()} {s.general.copyright}. {s.text.footerRights}</p>
      </div>

      <CallbackDialog />
    </>
  );
}
