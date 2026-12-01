import Hero from "@/components/ui/ka220/Hero";
import Overview from "@/components/ui/ka220/Overview";
import Consortium from "@/components/ui/ka220/Consortium";
import { setRequestLocale } from "next-intl/server";
import WorkPackages from "@/components/ui/ka220/Workpackages";
import Timeline from "@/components/ui/ka220/Timeline";

export default async function Ka220({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
    <Hero/>
    <Overview/>
    <Consortium />
    <WorkPackages />
    <Timeline />
    </>
  );
}