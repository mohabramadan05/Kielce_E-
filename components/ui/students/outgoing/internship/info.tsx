import { getTranslations } from "next-intl/server";

export default async function Info() {
  const t = await getTranslations("Internship");
  const info = t.raw("info") as string[];
  const skills = t.raw("skills") as string[];

  return (
    <section className="mx-auto w-full max-w-6xl px-5">
      <div className="rounded-3xl bg-surface-2 p-7">
        <h2 className="text-lg font-extrabold text-brand-ink">{t("infoTitle")}</h2>

        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-fg-2">
          {info.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>

        <p className="mt-5 text-xs font-bold text-brand-ink">{t("skillsTitle")}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s} className="rounded-full bg-surface px-3 py-1 text-xs text-fg">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}