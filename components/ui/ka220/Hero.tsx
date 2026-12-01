import { getTranslations } from "next-intl/server"

export default async function Hero(){
    const t = await getTranslations("KA220");
    return (
        <>
        <div className="w-full h-min p-4 md:p-8 lg:p-16 flex flex-col gap-6 justify-center items-center bg-bg">
            <span className="px-4 py-2 text-sm md:text-base text-brand font-black bg-brand-tint/70 rounded-full">
                {t("title")}
            </span>
            <h1 className="text-2xl md:text-5xl font-black text-fg">{t("sub-title")}</h1>
            <p className="w-[90%] md:w-1/2 text-fg-2 text-center text-base md:text-lg">{t("desc")}</p>

            <div className=" flex flex-cols justify-center items-center gap-4 text-sm">
                <div>
                  <span>{t("duration")}</span> 
                  <span className="font-semibold">{t("date")}</span>
                </div>
                <div>
                  <span>{t("budget")}</span> 
                  <span className="font-semibold">{t("amount")}</span>
                </div>
                  
            </div>
        </div>

        <div className="mx-auto w-full max-w-4xl p-5">
  <div className="rounded-3xl bg-brand p-8 text-white">
    <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wide">
      {t("open-call")}
    </span>

    <h1 className="mt-4 text-3xl font-extrabold">{t("header")}</h1>
    <p className="mt-3 leading-relaxed text-white/90">{t("topic")}</p>
    <div className="mt-6 flex flex-wrap items-center gap-5">
      <a
        href="https://..."
        target="_blank"
        className="rounded-full bg-black/60 px-6 py-3 font-bold text-sky-300 hover:bg-black/75"
      >
        {t("Apply-button")} →
      </a>
      <p className="text-sm text-white/80">{t("deadline")}</p>
    </div>
  </div>
</div>
        </>
    )
}