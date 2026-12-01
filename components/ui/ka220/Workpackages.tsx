import { getTranslations } from "next-intl/server";

const keys = ["wp1", "wp2", "wp3", "wp4"];

export default async function WorkPackages() {
  const t = await getTranslations("KA220");

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12">
      <h2 className="mb-6 text-2xl font-extrabold text-fg">{t("workPackages")}</h2>

      <div>
        {keys.map((k) => (
          <div
            key={k}
            className="grid grid-cols-[4rem_1fr] gap-4 border-b border-line py-5 last:border-b-0 md:grid-cols-[8rem_1fr]"
          >
            <p className="text-sm font-bold text-brand-ink">{k.toUpperCase()}</p>
            <div>
              <h3 className="text-base font-semibold text-fg">{t(`${k}.title`)}</h3>
              <p className="mt-1 text-sm text-fg-3">{t(`${k}.text`)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}