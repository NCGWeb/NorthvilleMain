import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getOffices, getSettings } from "@northville/core";
import { WRAP } from "../_components/ui";
import { CallbackDialog } from "./CallbackForm";
import { MobileNav } from "./MobileNav";
import { NAV, PHONE, SERVICES } from "./content";
import { Callback } from "./parts";

// Private preview: kept out of search engines until approved.
export const metadata: Metadata = { title: "Fundraising support", robots: { index: false, follow: false } };

export default async function FundraisingLayout({ children }: { children: React.ReactNode }) {
  const [s, offices] = await Promise.all([getSettings(), getOffices()]);
  const logo = s.general.logo ? <Image src={s.general.logo} alt={s.general.siteName} width={983} height={197} priority className="h-9 w-auto max-w-full md:h-10" /> : <span className="font-sans font-bold">{s.general.siteName}</span>;

  return (
    <>
      {/* These pages have their own menu and footer, so the main site's are hidden while one is open. */}
      <style>{"body>header,body>footer{display:none}"}</style>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy text-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-x-6 gap-y-2 px-4 py-3 md:px-8 md:py-5">
          <Link href="/fundraising">{logo}</Link>
          <nav aria-label="Page" className="hidden gap-6 whitespace-nowrap font-sans text-sm font-medium text-white/85 lg:flex">
            {NAV.map((l) => <Link key={l.href} href={l.href} className="link-u py-1 hover:text-white">{l.label}</Link>)}
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            <span className="hidden font-sans font-semibold text-white md:block">{PHONE}</span>
            <Callback small />
          </div>
          <MobileNav logo={logo} />
        </div>
      </header>

      {children}

      <div className="bg-navy font-sans text-sm text-white/75">
        <div className={`${WRAP} grid gap-8 py-12 sm:grid-cols-2 md:grid-cols-12`}>
          <div className="md:col-span-3">{logo}</div>
          <ul className="space-y-2 md:col-span-3">
            <li className="font-semibold text-sky">Services</li>
            {SERVICES.map((x) => <li key={x.name}><Link href="/fundraising#services">{x.name}</Link></li>)}
          </ul>
          <ul className="space-y-2 md:col-span-2">
            <li className="font-semibold text-sky">Others</li>
            {NAV.slice(1).map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            <li><a href="/">{s.general.siteName}</a></li>
          </ul>
          <ul className="space-y-2 sm:col-span-2 md:col-span-4">
            <li className="font-semibold text-sky">Get in touch</li>
            {s.contact.email && <li><a href={`mailto:${s.contact.email}`} className="[overflow-wrap:anywhere] hover:text-white">{s.contact.email}</a></li>}
            {s.contact.phones.map((p) => <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-white">{p}</a></li>)}
            {s.contact.officeHours && <li className="text-white/60">{s.contact.officeHours}</li>}
            {offices.map((o) => (
              <li key={o.id} className="pt-2">
                <span className="font-semibold text-white">{o.city}</span>
                <address className="not-italic text-white/60">{o.address}</address>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-white/10 py-4 text-center text-white/60">© {new Date().getFullYear()} {s.general.copyright}. {s.text.footerRights}</p>
      </div>

      <CallbackDialog />
    </>
  );
}
