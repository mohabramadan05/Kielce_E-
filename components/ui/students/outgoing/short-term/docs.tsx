import { getTranslations } from "next-intl/server";
import { MoveUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
export default async function Funding() {
  const t = await getTranslations("short-term");
  const items = t.raw("required_documents.items") as string[];

  return (
    <div className="w-full h-min p-4 md:p-8 lg:p-16 flex flex-col gap-2 justify-center items-start bg-surface-2">
      <h1 className="font-black text-1xl md:text-2xl lg:text-3xl text-fg">
        {t("required_documents.heading")}
      </h1>{" "}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-4 w-full">
        {items.map((f) => (
          <Link
            href=""
            key={f}
            className="p-5 flex flex-row justify-between items-center bg-bg rounded-2xl shadow"
          >
            <p className="text-base md:text-lg text-fg font-semibold">{f}</p>
            <MoveUpRight className="w-5 h-5 text-brand-ink" />
          </Link>
        ))}
      </div>
    </div>
  );
}
