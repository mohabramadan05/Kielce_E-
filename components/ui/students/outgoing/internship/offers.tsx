import { getTranslations } from "next-intl/server";

const offers = [
  { label: "Erasmus internships", href: "https://..." },
  { label: "Erasmus intern", href: "https://..." },
  { label: "Euro placements", href: "https://..." },
  { label: "Piktalent", href: "https://..." },
];

export default async function Offers() {
  const t = await getTranslations("Internship");
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12">
      <h2 className="mb-5 text-2xl font-extrabold text-fg">{t("offersTitle")}</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {offers.map((o) => (
          <a
            key={o.label}
            href={o.href}
            target="_blank"
            className="rounded-xl bg-surface-2 px-5 py-4 text-sm font-semibold text-fg hover:underline"
          >
            {o.label} →
          </a>
        ))}
      </div>
    </section>
  );
}