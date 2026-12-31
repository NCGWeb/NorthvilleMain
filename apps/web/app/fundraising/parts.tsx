import { Reveal } from "../_components/Reveal";
import { HERO } from "./content";
import { WRAP, buttonClass } from "../_components/ui";

export const Callback = ({ small }: { small?: boolean }) => (
  <button type="button" data-callback className={buttonClass("royal", small ? "md" : "lg")}>{HERO.cta}</button>
);

export function Band({ id, title, children, as: Tag = "h2" }: { id?: string; title: string; children: React.ReactNode; as?: "h1" | "h2" }) {
  return (
    <section id={id} className={`${WRAP} scroll-mt-28 py-12 md:py-16`}>
      <Reveal>
        <Tag className="mb-8 text-center text-[1.75rem] text-navy sm:text-[2rem]">{title}</Tag>
      </Reveal>
      <Reveal delay={120}>{children}</Reveal>
    </section>
  );
}

export function Logos({ label, count }: { label: string; count: number }) {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <Reveal variant="zoom" delay={(i % 5) * 70}>
            <div className="lift grid h-24 place-items-center border border-line bg-white px-2 text-center font-sans text-xs text-muted transition-colors hover:border-royal hover:text-royal">{label}</div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
