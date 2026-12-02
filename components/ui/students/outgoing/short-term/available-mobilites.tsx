import { getTranslations } from "next-intl/server";
type Mobility = {
  place: string;
  title: string;
  format: string;
  dates: string;
  ects: number;
  participants: number;
  description: string;
  buttons: string[]; // first button is the primary action
};
export default async function Hero() {
  const t = await getTranslations("short-term");
  const mobilities = t.raw("mobilities") as Mobility[];

  return (
    <div className="w-full h-min p-4 md:p-8 lg:p-16 flex flex-col gap-6 justify-center items-start bg-bg">
      <h1 className="font-black text-1xl md:text-2xl lg:text-3xl text-fg">
        {t("available_mobilities_heading")}
      </h1>
      {/* Do it in here  */}
      <div className="grid w-full gap-5 grid-cols-1">
        {mobilities.map((m) => (
          <article
            key={m.title}
            className="flex flex-col gap-3 rounded-xl border border-fg/15 border-t-4 border-t-brand bg-bg p-5"
          >
            <div className="text-sm font-bold uppercase tracking-wide text-brand">
              {m.place}
            </div>

            <h2 className="text-base md:text-lg font-bold leading-snug text-fg">
              {m.title}
            </h2>

            <div className="flex flex-wrap gap-2 text-sm text-fg/80">
              <span className="rounded-full bg-fg/5 px-2.5 py-1">
                {m.format}
              </span>
              <span className="rounded-full bg-fg/5 px-2.5 py-1">
                {t("dates_label")}: {m.dates}
              </span>
              <span className="rounded-full bg-fg/5 px-2.5 py-1">
                {m.ects} {t("ects_label")}
              </span>
              <span className="rounded-full bg-fg/5 px-2.5 py-1">
                {t("participants_label")}: {m.participants}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-fg/80">
              {m.description}
            </p>

            <div className="mt-auto flex flex-wrap gap-2">
              {m.buttons.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  className={
                    i === 0
                      ? "rounded-full bg-brand px-4 py-2 text-sm font-semibold text-bg"
                      : "rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand"
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
      {/*  */}
      <p className="text-sm md:text-base text-fg-2">
        {t("past_mobilities_note")}
      </p>
    </div>
  );
}
