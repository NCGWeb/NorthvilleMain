import { ImageIcon } from "lucide-react";
import { Reveal } from "../_components/Reveal";
import { WRAP } from "../_components/ui";
import { FAQS, HERO, LOGO_ROWS, PHONE, SERVICES, STATS, TESTIMONIALS } from "./content";
import { Band, Callback, Logos } from "./parts";

export default function Fundraising() {
  const [portfolio, ...partners] = LOGO_ROWS;

  return (
    <>
      <section className="mesh text-white">
      <svg aria-hidden className="hero-lines pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" fill="none" stroke="white">
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} pathLength={1} style={{ animationDelay: `${0.2 + i * 0.12}s` }} d={`M ${520 + i * 34} 0 C ${760 + i * 22} 240, ${1080 - i * 10} 360, 1440 ${120 + i * 26}`} strokeOpacity={0.16} />
        ))}
      </svg>
      <div className={`${WRAP} relative grid items-center gap-10 py-14 md:grid-cols-2 md:py-24`}>
        <div className="hero-in">
          <h1 className="text-[2.5rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem]">{HERO.heading}</h1>
          <p className="mt-5 text-lg text-white/80">{HERO.intro}</p>
          <div className="mt-6"><Callback /></div>
          <p className="mt-4 font-sans font-semibold md:hidden">{PHONE}</p>
        </div>
        <figure className="hero-in">
          <div className="grid aspect-video place-items-center border border-white/25 bg-white/5 font-sans text-sm text-white/70">
            <span className="flex flex-col items-center gap-3"><ImageIcon size={32} aria-hidden />{HERO.media}</span>
          </div>
          <figcaption className="mt-4 text-center font-sans text-sm text-white/80">{HERO.caption}</figcaption>
        </figure>
      </div>
      </section>

      <section className="border-b border-line bg-mist">
        <dl className={`${WRAP} grid grid-cols-2 gap-x-6 gap-y-10 py-14 text-center md:grid-cols-3`}>
          {STATS.map((x, i) => (
            <Reveal key={x.label} delay={(i % 3) * 120} className="flex flex-col-reverse">
              <dt className="mt-2 font-sans text-sm text-muted">{x.label}</dt>
              <dd className="font-sans text-[2rem] font-semibold text-royal">{x.value}</dd>
            </Reveal>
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
            <li key={x.name} className="group lift border-t-2 border-royal pt-5">
              <span className="mb-4 grid h-12 w-12 place-items-center bg-mist text-royal transition-colors duration-300 group-hover:bg-royal group-hover:text-white"><ImageIcon size={22} aria-hidden /></span>
              <h3 className="text-lg text-navy">{x.name}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-muted">{x.text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band title="Testimonials">
        <ul className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((n) => (
            <li key={n} className="lift border-t border-line pt-5 transition-colors hover:border-royal">
              <p className="text-lg text-muted">[Client testimonial {n}]</p>
              <p className="mt-4 font-sans text-sm font-semibold text-navy">[Name, company]</p>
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
              <summary className="cursor-pointer font-semibold text-navy transition-colors hover:text-royal">{f.q}</summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Band>
    </>
  );
}
