import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/ui/students/outgoing/studies/hero";
import Steps from "@/components/ui/students/outgoing/shared/steps";
import Grant from "@/components/ui/students/outgoing/studies/grant";
import Lump from "@/components/ui/students/outgoing/studies/lump";
import Resources from "@/components/ui/students/outgoing/studies/resources";
import Cta from "@/components/ui/students/outgoing/studies/cta";

const steps = [
  { key: "step1", dark: true, ordered: true, side: "left" as const, link: "/students/partner-universities" },
  { key: "step2", dark: false, ordered: true, side: "right" as const, link: "/students/coordinators" },
  { key: "step3", dark: true, ordered: true, side: "left" as const },
  { key: "step4", dark: false, ordered: false, side: "right" as const },
  { key: "step5", dark: true, ordered: false, side: "left" as const },
];

export default async function StudiesPage({
  params,
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-col flex-1 items-center bg-bg w-full">
      <Hero />
      <Steps ns="Studies" steps={steps} />
      <Grant />
      <Resources />
      <Cta />
    </div>
  );
}