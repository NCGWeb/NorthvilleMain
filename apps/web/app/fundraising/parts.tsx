import Image from "next/image";
import { Reveal } from "../_components/Reveal";
import { HERO, type Logo } from "./content";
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

export function Logos({ label, count, logos }: { label: string; count: number; logos?: Logo[] }) {
  // Phones: one sliding row, with a second copy of the tiles to make the loop seamless. Larger screens: a grid.
  return (
    <div className="overflow-hidden motion-reduce:overflow-x-auto">
      <ul className={`logo-slide flex w-max sm:grid sm:w-auto sm:grid-cols-4 sm:gap-2 ${count % 5 === 0 ? "md:grid-cols-5" : ""}`} style={{ ["--t" as string]: `${count * 3}s` }}>
        {Array.from({ length: count * 2 }, (_, i) => (
          <li key={i} aria-hidden={i >= count || undefined} className={`mr-2 w-32 shrink-0 sm:mr-0 sm:w-auto ${i >= count ? "sm:hidden motion-reduce:hidden" : ""}`}>
            <div className="lift grid h-24 place-items-center border border-line bg-white px-2 text-center font-sans text-xs text-muted transition-colors hover:border-royal hover:text-royal">
              {logos ? <Image src={logos[i % count]!.src} alt={i < count ? logos[i % count]!.name : ""} width={logos[i % count]!.width} height={logos[i % count]!.height} sizes="160px" className="max-h-16 w-auto max-w-full object-contain" /> : label}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
