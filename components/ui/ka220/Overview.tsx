import { getTranslations } from "next-intl/server";

const keys = ["mission", "vision", "goal"];

export default async function Overview() {
  const t = await getTranslations("KA220");

  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-12">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {keys.map((k) => (
          <div key={k} className="rounded-2xl bg-surface-2 p-6">
            <h3 className="text-xs font-bold uppercase tracking-wide text-brand-ink">
              {t(`${k}.title`)}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-fg-2">
              {t(`${k}.text`)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}