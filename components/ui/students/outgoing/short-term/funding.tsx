import { getTranslations } from "next-intl/server";
import GreenTravelChart from "./lump";
type Grants = {
  label: string;
  amount: string;
  day: string;
};
export default async function Funding() {
  const t = await getTranslations("short-term");
  const funding = t.raw("funding.daily_grants") as Grants[];
  return (
    <div className="w-full h-min p-4 md:p-8 lg:p-16 flex flex-col gap-2 justify-center items-start bg-surface-2">
      <h1 className="font-black text-1xl md:text-2xl lg:text-3xl text-fg">
        {t("funding.heading")}
      </h1>
      <p className="text-sm md:text-base text-fg-2">
        {t("funding.rates_note")}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-4 w-full">
        {funding.map((f, i) => (
          <div
            key={i}
            className="p-5 flex flex-col gap-2 justify-start items-start bg-bg rounded-2xl shadow "
          >
            <p className="text-base md:text-lg text-fg-3 font-black">
              {f.label}
            </p>
            <h1 className="font-black text-xl md:text-3xl text-brand">
              {f.amount} <span className="font-normal text-base md:text-xl text-fg-2"> {f.day}</span>
            </h1>
          </div>
        ))}
      </div>
       <h1 className="font-black text-1xl md:text-2xl lg:text-3xl text-fg mt-3">
        {t("funding.lump_sum.title")}
      </h1>
      <p className="text-sm md:text-base text-fg-2">
        {t("funding.lump_sum.note")}
      </p>
      <div className="flex justify-center w-full bg-bg shadow rounded-3xl my-4">
        <GreenTravelChart/>
      </div>
    </div>
  );
}
