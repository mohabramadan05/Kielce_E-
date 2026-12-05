import { getTranslations } from "next-intl/server";
import GrantMap from "./grantmap";
import { grantGroups } from "@/data/grants";

const groups = [
  { key: "group1", color: "#D9A441" },
  { key: "group2", color: "#11406e" },
  { key: "group3", color: "#C8202F" },
];

export default async function Grant() {
  const t = await getTranslations("Internship");

  return (
    <section className="w-full bg-surface-2">
      <div className="mx-auto w-full max-w-6xl px-5 py-12">
        <h2 className="text-2xl font-extrabold text-fg">{t("grantTitle")}</h2>
        <p className="mt-1 text-sm text-fg-3">{t("grantSub")}</p>

        <GrantMap>
  <div className="flex flex-wrap gap-x-5 gap-y-1 border-t border-line p-3 text-xs md:absolute md:bottom-4 md:left-4 md:z-10 md:flex-col md:gap-y-0 md:rounded-xl md:border-t-0 md:bg-surface md:shadow-md">
    {grantGroups.map((g) => (
      <p key={g.key} className="flex items-center gap-2 text-fg-2">
        <span className="h-3 w-3 rounded-sm" style={{ background: g.color }} />
        {t(g.key)}
      </p>
    ))}
  </div>
</GrantMap>

        <p className="mt-3 text-xs text-fg-3">{t("grantNote")}</p>
      </div>
    </section>
  );
}