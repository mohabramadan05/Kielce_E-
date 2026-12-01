import { getTranslations, getLocale } from "next-intl/server";
import { consortium } from "@/data/Ka220"

export default async function Consortium() {
  const t = await getTranslations("KA220");
  const locale = await getLocale();
  const countries = new Intl.DisplayNames([locale], { type: "region" });

  return (
    <section className="w-full bg-surface-2">
      <div className="mx-auto w-full max-w-6xl px-5 py-12">
        <h2 className="mb-6 text-2xl font-extrabold text-fg">{t("consortium")}</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {consortium.map((c) => (
            <div key={c.name} className="rounded-2xl bg-surface p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-ink">
                {t(c.role)}
              </p>
              <p className="mt-2 text-sm font-semibold text-fg">{c.name}</p>
              <p className="mt-1 text-xs text-fg-3">
                {countries.of(c.country.toUpperCase())}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}