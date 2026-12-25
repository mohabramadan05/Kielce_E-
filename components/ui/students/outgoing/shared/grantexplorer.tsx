"use client";
import { asset } from "@/lib/asset";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import GrantMap from "../internship/grantmap";
import { grantGroups } from "@/data/grants";

export default function GrantExplorer({ ns }: { ns: string }) {
  const t = useTranslations(ns);
  const locale = useLocale();
  const names = new Intl.DisplayNames([locale], { type: "region" });

  const [selected, setSelected] = useState("all");

  // which groups get colored on the map
  const shown =
    selected === "all" ? grantGroups : grantGroups.filter((g) => g.key === selected);

  // the group whose list is visible (undefined when "all")
  const current = grantGroups.find((g) => g.key === selected);

  return (
    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-[1fr_260px]">
      {/* LEFT: the map */}
      <GrantMap groups={shown} />

      {/* RIGHT: buttons + list (goes under the map on phones) */}
      <div className="flex flex-col gap-2">
        <button
          onClick={() => setSelected("all")}
          className={`rounded-xl border px-4 py-2.5 text-left text-sm font-bold ${
            selected === "all"
              ? "border-brand bg-brand text-white"
              : "border-line bg-surface text-fg-2"
          }`}
        >
          {t("showAll")}
        </button>

        {grantGroups.map((g) => (
          <button
            key={g.key}
            onClick={() => setSelected(g.key)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-bold ${
              selected === g.key
                ? "border-brand bg-brand-tint text-brand-ink"
                : "border-line bg-surface text-fg-2"
            }`}
          >
            <span className="h-3 w-3 rounded-sm" style={{ background: g.color }} />
            {t(g.key)}
          </button>
        ))}

        {/* small list of countries */}
        <div className="mt-1 max-h-64 overflow-y-auto rounded-xl bg-surface p-3">
          {current ? (
            <ul className="space-y-1.5">
              {current.codes.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm text-fg-2">
                  <img src={asset(`/flags/${c}.svg`)} alt="" className="h-3.5 w-5 rounded-sm object-cover" />
                  {names.of(c.toUpperCase())}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-fg-3">{t("pickGroup")}</p>
          )}
        </div>
      </div>
    </div>
  );
}