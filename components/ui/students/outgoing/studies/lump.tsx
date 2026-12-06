import { getTranslations } from "next-intl/server";
import { lumpSums } from "@/data/lumpsum";

const GREEN = "#2E9E5B";
const NAVY = "#11406e";
const MAX = 1800; // the tallest bar is 1735
const BAR_AREA = 200; // px

function Bar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex flex-col items-center justify-end">
      <span className="mb-1 text-[11px] font-bold" style={{ color }}>{value}€</span>
      <div
        className="w-7 rounded-t-md sm:w-9"
        style={{ height: Math.max(4, (value / MAX) * BAR_AREA), background: color }}
      />
    </div>
  );
}

export default async function Lump() {
  const t = await getTranslations("Studies");

  return (
    <div className="mt-10">
      <h3 className="text-base font-extrabold text-fg">{t("lumpTitle")}</h3>
      <p className="mt-1 text-sm text-fg-3">{t("lumpSub")}</p>

      <div className="mt-4 rounded-2xl bg-surface p-4">
        <div className="mb-4 flex gap-5 text-xs font-bold">
          <span className="flex items-center gap-2" style={{ color: GREEN }}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: GREEN }} /> {t("green")}
          </span>
          <span className="flex items-center gap-2" style={{ color: NAVY }}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: NAVY }} /> {t("standard")}
          </span>
        </div>

        {/* scrolls sideways on phones */}
        <div className="overflow-x-auto">
          <div className="flex min-w-170 items-end">
            {lumpSums.map((r) => (
              <div key={r.range} className="flex flex-1 flex-col items-center">
                <div className="flex items-end gap-1 border-b border-line px-2" style={{ height: BAR_AREA + 24 }}>
                  <Bar value={r.green} color={GREEN} />
                  <Bar value={r.standard} color={NAVY} />
                </div>
                <p className="mt-2 text-xs text-fg-2">{r.range}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-fg-3">
        {t("lumpNote")}{" "}
        <a href="https://erasmus-plus.ec.europa.eu/resources-and-tools/distance-calculator" target="_blank" className="text-brand-ink underline">
          {t("distance")} →
        </a>
      </p>
    </div>
  );
}