import { getTranslations } from "next-intl/server";

const keys = ["tl1", "tl2", "tl3", "tl4", "tl5"];

export default async function Timeline() {
  const t = await getTranslations("KA220");

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12">
      <h2 className="mb-6 text-2xl font-extrabold text-fg">{t("timeline")}</h2>

      <div>
        {keys.map((k) => (
          <div
            key={k}
            className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4 md:grid-cols-[14rem_1fr]"
          >
            <p className="text-sm font-bold text-brand-ink">{t(`${k}.date`)}</p>
            <p className="text-sm text-fg-2">{t(`${k}.text`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}