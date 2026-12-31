import type { Metadata } from "next";
import { MEETINGS } from "../content";
import { Band, Callback, Logos } from "../parts";

export const metadata: Metadata = { title: "Investor meetings" };

export default function InvestorMeetings() {
  return (
    <Band title={MEETINGS.heading} as="h1">
      <p className="mx-auto mb-6 max-w-2xl text-center text-muted">{MEETINGS.intro}</p>
      <div className="mb-10 text-center"><Callback /></div>
      <Logos label="Investor logo" count={MEETINGS.logos} />
    </Band>
  );
}
