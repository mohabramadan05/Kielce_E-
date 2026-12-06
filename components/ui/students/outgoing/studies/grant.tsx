import { getTranslations } from "next-intl/server";
import GrantMap from "../internship/grantmap";
import Lump from "./lump";
import { grantGroups } from "@/data/grants";
import GrantExplorer from "../shared/grantexplorer";


export default async function Grant() {
  const t = await getTranslations("Studies");

  return (
    <section className="w-full bg-surface-2">
      <div className="mx-auto w-full max-w-6xl px-5 py-12">
        <h2 className="text-2xl font-extrabold text-fg">{t("grantTitle")}</h2>
        <p className="mt-1 text-sm text-fg-3">{t("grantSub")}</p>

        <GrantExplorer ns="Studies" />

        <p className="mt-3 text-xs text-fg-3">{t("grantNote")}</p>

        <Lump />
      </div>
    </section>
  );
}