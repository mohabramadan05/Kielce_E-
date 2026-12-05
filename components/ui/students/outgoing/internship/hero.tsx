import { getTranslations } from "next-intl/server";

export default async function Hero() {
  const t = await getTranslations("Internship");
  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-12 text-center">
      <span className="inline-block rounded-full bg-brand-tint px-3 py-1 text-xs font-bold uppercase text-brand-ink">
        {t("badge")}
      </span>
      <h1 className="mt-4 text-4xl font-extrabold text-fg">{t("title")}</h1>
      <p className="mt-3 text-fg-3">{t("subtitle")}</p>
    </section>
  );
}