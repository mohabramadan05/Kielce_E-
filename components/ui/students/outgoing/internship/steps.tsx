import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const steps = [
  { key: "step1", dark: true, ordered: true, side: "left" },
  { key: "step2", dark: false, ordered: false, side: "right" },
  { key: "step3", dark: false, ordered: false, side: "left" },
];

// curved arrow that points down (flip = mirrored, points down-left)
function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 80 60"
      width="72"
      height="54"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={flip ? "scale-x-[-1]" : ""}
      aria-hidden
    >
      <path d="M4 8 Q 56 2 60 46" />
      <path d="M50 37 L60 48 L69 36" />
    </svg>
  );
}

export default async function Steps() {
  const t = await getTranslations("Internship");

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12">
      <h2 className="mb-6 text-2xl font-extrabold text-fg">{t("howTitle")}</h2>

      <div className="flex flex-col gap-4">
        {steps.map((s, i) => {
          const items = t.raw(`${s.key}.items`) as string[];
          const List = s.ordered ? "ol" : "ul";

          return (
            <div key={s.key} className="flex flex-col gap-4">
              <div
                className={`w-full rounded-2xl p-6 md:w-1/2 ${
                  s.side === "right" ? "md:self-end" : ""
                } ${s.dark ? "bg-brand text-white" : "border border-line bg-surface-2 text-fg-2"}`}
              >
                <p className={`text-xs font-bold uppercase tracking-wide ${s.dark ? "text-white" : "text-brand-ink"}`}>
                  {t(`${s.key}.label`)}
                </p>

                <List className={`mt-3 space-y-2 pl-5 text-sm ${s.ordered ? "list-decimal" : "list-disc"}`}>
                  {items.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </List>

                {s.key === "step1" && (
                  <Link href="/students/coordinators" className="mt-4 inline-block text-sm font-bold underline">
                    {t("step1.link")} →
                  </Link>
                )}
              </div>

              {/* arrow 1: in the right half, next to card 1 */}
              {i === 0 && (
                <div className="hidden w-1/2 self-end pl-8 text-brand-ink md:block">
                  <Arrow />
                </div>
              )}

              {/* arrow 2: in the left half, next to card 2 */}
              {i === 1 && (
                <div className="hidden w-1/2 justify-end pr-8 text-brand-ink md:flex">
                  <Arrow flip />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}