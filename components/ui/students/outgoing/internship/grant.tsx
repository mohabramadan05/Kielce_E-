import { getTranslations } from "next-intl/server";
import GrantExplorer from "../shared/grantexplorer";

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

        <GrantExplorer ns="Studies" />


        <p className="mt-3 text-xs text-fg-3">{t("grantNote")}</p>
      </div>
    </section>
  );
}