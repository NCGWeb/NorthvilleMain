import type { Metadata } from "next";
import { CallbackForm } from "../CallbackForm";
import { CONTACT, PHONE } from "../content";
import { Band } from "../parts";

export const metadata: Metadata = { title: "Contact our fundraising team" };

export default function Contact() {
  return (
    <Band title={CONTACT.heading} as="h1">
      <div className="mx-auto max-w-xl">
        <p className="mb-6 text-center text-muted">{CONTACT.intro}</p>
        <CallbackForm idPrefix="contact" />
        <p className="mt-4 text-center font-sans text-sm text-muted">Phone: {PHONE}</p>
      </div>
    </Band>
  );
}
