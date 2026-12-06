import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function Cta() {
  const t = await getTranslations("Internship");
  return (
    <section className="w-full bg-brand px-5 py-14 text-center text-white">
      <h2 className="text-2xl font-extrabold">{t("ctaTitle")}</h2>
      <p className="mx-auto mt-2 max-w-md text-white/80">{t("ctaText")}</p>
      <Link
        href="/contact"
        className="mt-5 inline-block rounded-full bg-white px-6 py-3 font-bold text-brand"
      >
        {t("ctaButton")} →
      </Link>
    </section>
  );
}