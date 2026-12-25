import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
type Grants = {
  label: string;
  target: string;
};
export default async function interested() {
  const t = await getTranslations("short-term");
  const items = t.raw("cta.buttons") as Grants[];
  return (
    <div className="bg-brand w-full h-min px-6 py-4 lg:py-16 flex flex-col gap-4 justify-center items-center">
      <h1 className="text-center text-white text-xl md:text-2xl font-black">
        {t("cta.title")}
      </h1>
      <p className="text-center text-base md:text-xl text-fg-4">
        {t("cta.text")}
      </p>
      <div className="flex flex-col md:flex-row justify-center items-center gap-5 ">
        {items.map((f, i) => (
          <Link
            href={f.target}
            key={i}
            className="bg-white text-sm md:text-base text-brand px-6 py-3 rounded-full font-bold"
          >
            {f.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
