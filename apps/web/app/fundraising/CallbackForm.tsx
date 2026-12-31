"use client";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Spinner } from "../_components/Spinner";
import { POPUP } from "./content";
import { buttonClass } from "../_components/ui";

export function CallbackForm({ idPrefix }: { idPrefix: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const startedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...Object.fromEntries(new FormData(e.currentTarget)), message: "Callback request from the fundraising page", elapsed: Date.now() - startedAt.current }),
    }).catch(() => null);
    if (res?.ok) { setState("done"); return; }
    const json = res ? await res.json().catch(() => ({})) : {};
    setError(json.error ?? "Something went wrong. Please try again.");
    setState("idle");
  }

  if (state === "done") return <p role="status" className="bg-mist p-6 font-sans text-lg font-semibold text-navy">{POPUP.success}</p>;

  const field = "mt-1.5 w-full rounded-sm border border-line bg-white px-4 py-3 text-base text-ink outline-none focus:border-royal focus:ring-4 focus:ring-royal/10";
  return (
    <form onSubmit={onSubmit} className="grid gap-4 text-left">
      <label htmlFor={`${idPrefix}-name`} className="block text-sm font-medium text-navy">Full Name *
        <input id={`${idPrefix}-name`} name="name" required autoComplete="name" className={field} />
      </label>
      <label htmlFor={`${idPrefix}-email`} className="block text-sm font-medium text-navy">Email *
        <input id={`${idPrefix}-email`} name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label htmlFor={`${idPrefix}-phone`} className="block text-sm font-medium text-navy">Phone Number (Preferably WhatsApp Number) *
        <input id={`${idPrefix}-phone`} name="phone" type="tel" required autoComplete="tel" className={field} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button disabled={state === "sending"} className={buttonClass("primary", "lg", "w-full justify-center disabled:opacity-70")}>
        {state === "sending" && <Spinner />}
        {state === "sending" ? "Sending" : "Submit"}
      </button>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </form>
  );
}

/** One popup for the fundraising pages. It opens by itself 6 seconds into every visit, and from any element marked data-callback. */
export function CallbackDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-callback]")) return;
      e.preventDefault();
      ref.current?.showModal();
    };
    document.addEventListener("click", onClick);
    // Left closed if the menu or this popup is already open.
    const timer = setTimeout(() => { if (!document.querySelector("dialog[open]")) ref.current?.showModal(); }, 6000);
    return () => { clearTimeout(timer); document.removeEventListener("click", onClick); };
  }, []);

  return (
    <dialog ref={ref} aria-labelledby="callback-title" onClick={(e) => e.target === ref.current && ref.current?.close()} className="m-auto max-h-[92dvh] w-[min(560px,calc(100%-2rem))] overflow-y-auto bg-white p-0 text-ink backdrop:bg-navy/70">
      <div className="relative p-6 sm:p-10">
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="absolute right-3 top-3 grid h-10 w-10 place-items-center text-navy hover:text-royal"><X size={20} aria-hidden /></button>
        <h2 id="callback-title" className="text-center text-[1.75rem] text-navy">{POPUP.heading}</h2>
        <p className="mb-6 mt-3 text-center text-muted">{POPUP.intro}</p>
        <CallbackForm idPrefix="popup" />
      </div>
    </dialog>
  );
}
