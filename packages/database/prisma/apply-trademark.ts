/**
 * Adds the trademark sign to an existing database. Safe to run more than once, and it only changes text that still has the original wording:
 *  - switches the logo and the social card to the versions that carry the sign
 *  - sets the footer trademark line (if empty) and puts the sign on the first mention in the footer description
 *  - puts the sign on the first mention on the About page and adds one sentence to the Intellectual Property part of the Terms page (a draft, for legal review)
 * Run: cd packages/database && npx tsx prisma/apply-trademark.ts   (with DATABASE_URL pointing at the database to update)
 */
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

try { process.loadEnvFile(new URL("../../../.env", import.meta.url)); } catch { /* real env */ }
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const NAME = "Northville Consulting Group";
const MARKED = "Northville™ Consulting Group";

async function setting(key: string, change: (v: Record<string, unknown>) => Record<string, unknown> | null) {
  const row = await prisma.siteSetting.findUnique({ where: { key } });
  if (!row) return;
  const next = change({ ...(row.value as Record<string, unknown>) });
  if (next) { await prisma.siteSetting.update({ where: { key }, data: { value: next as object } }); console.log(`setting ${key} updated`); }
}

/** Replace text inside both versions of a page's sections, only where the old wording is still there. */
async function editPage(slug: string, edit: (blocks: { type: string; data: Record<string, unknown> }[]) => boolean) {
  const page = await prisma.page.findUnique({ where: { slug } });
  if (!page) return;
  const draft = page.draftBlocks as { type: string; data: Record<string, unknown> }[];
  const published = page.publishedBlocks as { type: string; data: Record<string, unknown> }[];
  const a = edit(draft), b = edit(published);
  if (a || b) { await prisma.page.update({ where: { id: page.id }, data: { draftBlocks: draft as object[], publishedBlocks: published as object[] } }); console.log(`page ${slug} updated`); }
}

async function main() {
  await setting("general", (v) => {
    let changed = false;
    if (v.logo === "/seed/brand/logo-white-trim.png") { v.logo = "/seed/brand/logo-white-trim-tm.png"; changed = true; }
    if (!v.trademarkNote) { v.trademarkNote = "Northville™ is a trademark of Northville Consulting Group."; changed = true; }
    if (typeof v.footerBlurb === "string" && v.footerBlurb.startsWith(NAME)) { v.footerBlurb = v.footerBlurb.replace(NAME, MARKED); changed = true; }
    return changed ? v : null;
  });
  await setting("seo", (v) => (v.image === "/seed/brand/og-default.png" ? { ...v, image: "/seed/brand/og-default-tm.png" } : null));

  await editPage("about", (blocks) => {
    let changed = false;
    for (const blk of blocks) {
      if (blk.type === "hero" && typeof blk.data.subtext === "string" && blk.data.subtext.startsWith(`${NAME} is an integrated`)) { blk.data.subtext = blk.data.subtext.replace(NAME, MARKED); changed = true; }
    }
    return changed;
  });
  await editPage("terms-conditions", (blocks) => {
    let changed = false;
    for (const blk of blocks) {
      const body = blk.data.body;
      if (blk.type === "textSection" && typeof body === "string" && body.includes("may not be reused without permission.</p>") && !/trademark/i.test(body)) {
        blk.data.body = body.replace("may not be reused without permission.</p>", "may not be reused without permission. Northville™ and the Northville logo are trademarks of Northville Consulting Group.</p>");
        changed = true;
      }
    }
    return changed;
  });
}
main().finally(() => prisma.$disconnect());
