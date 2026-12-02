import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/ui/students/outgoing/short-term/hero";
import AM from "@/components/ui/students/outgoing/short-term/available-mobilites";
import Application from "@/components/ui/students/outgoing/short-term/application";
import Funding from "@/components/ui/students/outgoing/short-term/funding";
import Docs from "@/components/ui/students/outgoing/short-term/docs";
import Interested from "@/components/ui/students/outgoing/short-term/interested";


export default async function OutgoingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <AM/>
      <Application/>
      <Funding/>
      <Docs/>
      <Interested/>
    </div>
  );
}
