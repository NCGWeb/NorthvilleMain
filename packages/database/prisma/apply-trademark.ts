/**
 * Adds the trademark sign to an existing database. Safe to run more than once, and it only changes text that still has the original (or the earlier "Northville™") wording:
 *  - switches the logo and the social card to the versions that carry the sign above Northville (the full name with the sign is used in text only)
 *  - sets the footer trademark line and puts the sign after the full name on its first mention in the footer description
 *  - puts the sign after the full name on the first mention on the About page, and adds one sentence to the Intellectual Property part of the Terms page (a draft, for legal review)
 * Run: cd packages/database && npx tsx prisma/apply-trademark.ts   (with DATABASE_URL pointing at the database to update)
 */
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

try { process.loadEnvFile(new URL("../../../.env", import.meta.url)); } catch { /* real env */ }
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const NAME = "Northville Consulting Group";
const MARKED = "Northville Consulting Group™";
const EARLIER = "Northville™ Consulting Group";
const NOTE = "Northville Consulting Group™ and its logo are trademarks of Northville Consulting Group.";
const EARLIER_NOTES = ["Northville™ is a trademark of Northville Consulting Group.", "Northville™ and the Northville logo are trademarks of Northville Consulting Group."];
const OLD_LOGOS = ["/seed/brand/logo-white-trim.png", "/seed/brand/logo-white-trim-tm.png", "/seed/brand/logo-white-trim-mark.png"];
const OLD_OG = ["/seed/brand/og-default.png", "/seed/brand/og-default-tm.png", "/seed/brand/og-default-mark.png"];

type Block = { type: string; data: Record<string, unknown> };

/** Put the sign after the full name on its first mention, once. */
const mark = (text: string) => (text.includes(EARLIER) ? text.replace(EARLIER, MARKED) : text.includes(MARKED) ? text : text.replace(NAME, MARKED));

async function setting(key: string, change: (v: Record<string, unknown>) => boolean) {
  const row = await prisma.siteSetting.findUnique({ where: { key } });
  if (!row) return;
  const v = { ...(row.value as Record<string, unknown>) };
  if (change(v)) { await prisma.siteSetting.update({ where: { key }, data: { value: v as object } }); console.log(`setting ${key} updated`); }
}

/** Edit both versions of a page's sections, only where the old wording is still there. */
async function editPage(slug: string, edit: (blocks: Block[]) => boolean) {
  const page = await prisma.page.findUnique({ where: { slug } });
  if (!page) return;
  const draft = page.draftBlocks as Block[], published = page.publishedBlocks as Block[];
  const a = edit(draft), b = edit(published);
  if (a || b) { await prisma.page.update({ where: { id: page.id }, data: { draftBlocks: draft as object[], publishedBlocks: published as object[] } }); console.log(`page ${slug} updated`); }
}

async function main() {
  await setting("general", (v) => {
    let changed = false;
    if (typeof v.logo === "string" && OLD_LOGOS.includes(v.logo)) { v.logo = "/seed/brand/logo-white-trim-tm-top.png"; changed = true; }
    if (!v.trademarkNote || EARLIER_NOTES.includes(String(v.trademarkNote))) { v.trademarkNote = NOTE; changed = true; }
    if (typeof v.footerBlurb === "string" && (v.footerBlurb.startsWith(NAME) || v.footerBlurb.startsWith(EARLIER)) && mark(v.footerBlurb) !== v.footerBlurb) { v.footerBlurb = mark(v.footerBlurb); changed = true; }
    return changed;
  });
  await setting("seo", (v) => {
    if (typeof v.image === "string" && OLD_OG.includes(v.image)) { v.image = "/seed/brand/og-default-tm-top.png"; return true; }
    return false;
  });
  await editPage("about", (blocks) => {
    let changed = false;
    for (const blk of blocks) {
      const t = blk.data.subtext;
      if (blk.type === "hero" && typeof t === "string" && (t.startsWith(`${NAME} is an integrated`) || t.startsWith(`${EARLIER} is an integrated`))) { blk.data.subtext = mark(t); changed = true; }
    }
    return changed;
  });
  await editPage("terms-conditions", (blocks) => {
    let changed = false;
    for (const blk of blocks) {
      const body = blk.data.body;
      if (blk.type !== "textSection" || typeof body !== "string") continue;
      const earlier = EARLIER_NOTES.find((n) => body.includes(n));
      if (earlier) { blk.data.body = body.replace(earlier, NOTE); changed = true; }
      else if (body.includes("may not be reused without permission.</p>") && !/trademark/i.test(body)) { blk.data.body = body.replace("may not be reused without permission.</p>", `may not be reused without permission. ${NOTE}</p>`); changed = true; }
    }
    return changed;
  });
}
main().finally(() => prisma.$disconnect());
