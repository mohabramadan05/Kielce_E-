import { getTranslations } from "next-intl/server";

const resources = [
  { label: "Online application form", href: "https://..." },
  { label: "Questionnaire (DOC)", href: "https://..." },
  { label: "Online Learning Agreement", href: "https://..." },
  { label: "Credits sheet (karta zaliczeń)", href: "https://..." },
  { label: "Departure request form", href: "https://..." },
  { label: "Erasmus+ step-by-step guide", href: "https://..." },
];

export default async function Resources() {
  const t = await getTranslations("Studies");
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12">
      <h2 className="mb-5 text-2xl font-extrabold text-fg">{t("resourcesTitle")}</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((r) => (
          <a key={r.label} href={r.href} target="_blank"
            className="rounded-xl bg-surface-2 px-5 py-4 text-sm font-semibold text-fg hover:underline">
            {r.label} →
          </a>
        ))}
      </div>
    </section>
  );
}