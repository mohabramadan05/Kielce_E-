import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/ui/students/outgoing/internship/hero";
import Info from "@/components/ui/students/outgoing/internship/info";
import Steps from "@/components/ui/students/outgoing/internship/steps";
import Grant from "@/components/ui/students/outgoing/internship/grant";
import Offers from "@/components/ui/students/outgoing/internship/offers";
import Cta from "@/components/ui/students/outgoing/internship/cta";

export default async function InternshipPage({
  params,
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-col flex-1 items-center bg-bg w-full">
      <Hero/>
      <Info />
      <Steps />
      <Grant />
      <Offers />
      <Cta />
    </div>
  );
}