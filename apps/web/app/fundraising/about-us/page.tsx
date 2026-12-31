import type { Metadata } from "next";
import { ABOUT } from "../content";
import { Band, Callback } from "../parts";

export const metadata: Metadata = { title: "About our fundraising support" };

export default function About() {
  return (
    <Band title={ABOUT.heading} as="h1">
      <div className="mx-auto max-w-2xl space-y-4 text-center text-muted">{ABOUT.text.map((p) => <p key={p}>{p}</p>)}</div>
      <div className="mt-10 text-center"><Callback /></div>
    </Band>
  );
}
