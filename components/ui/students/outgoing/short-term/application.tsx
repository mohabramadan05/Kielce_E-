import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function Application() {
  const t = await getTranslations("short-term");

  const timeFrame = t.raw("application_steps.time_frame.items") as string[];
  const beforeItems = t.raw(
    "application_steps.before_mobility.items",
  ) as string[];

  return (
    <div className="w-full h-min p-4 md:p-8 lg:p-16 flex flex-col gap-6 justify-center items-start bg-surface-2">
      <h1 className="font-black text-1xl md:text-2xl lg:text-3xl text-fg">
        {t("application_steps.heading")}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <div className="rounded-2xl bg-bg p-4 w-full flex flex-col gap-1.5">
          <h1 className="font-black text-sm md:text-base text-brand">
            {t("application_steps.time_frame.title")}
          </h1>
          <ul className="list-disc pl-5">
            {timeFrame.map((i) => (
              <li className="text-sm md:text-base text-fg-2" key={i}>
                {i}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-bg p-4 w-full flex flex-col gap-1.5">
          <h1 className="font-black text-sm md:text-base text-brand">
            {t("application_steps.green_travel.title")}
          </h1>
          <p className="text-sm md:text-base text-fg-2">
            {t("application_steps.green_travel.text")}
          </p>
          <Link href="" className="text-brand text-sm md:text-base underline underline-offset-4 font-semibold"> {t("application_steps.green_travel.link")}</Link>
        </div>
        <div className="rounded-2xl bg-bg p-4 w-full flex flex-col gap-1.5">
          <h1 className="font-black text-sm md:text-base text-brand">
            {t("application_steps.insurance.title")}
          </h1>
          <p className="text-sm md:text-base text-fg-2">
            {t("application_steps.insurance.text")}
          </p>
        </div>
        <div className="rounded-2xl bg-bg p-4 w-full flex flex-col gap-1.5">
          <h1 className="font-black text-sm md:text-base text-brand">
            {t("application_steps.before_mobility.title")}
          </h1>
          <p className="text-sm md:text-base text-fg-2">
            {t("application_steps.before_mobility.text")}
          </p>
          <ul className="list-disc pl-5">
            {beforeItems.map((i) => (
              <li className="text-sm md:text-base text-fg-2" key={i}>
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
       <div className="rounded-2xl bg-brand p-4 w-full flex flex-col gap-1.5">
          <h1 className="font-black text-sm md:text-base text-fg-4">
            {t("application_steps.after_mobility.title")}
          </h1>
          <p className="text-sm md:text-base text-white">
            {t("application_steps.after_mobility.text")}
          </p>
        </div>
    </div>
  );
}
