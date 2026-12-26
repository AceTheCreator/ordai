import { Difference } from "@/components/sections/Difference";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Frontdesk } from "@/components/sections/Frontdesk";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { UseCases } from "@/components/sections/UseCases";

export default function Home() {
  return (
    <main id="main" className="flex flex-col gap-2 sm:gap-3">
      <Hero />
      <Problem />
      <Services />
      <Frontdesk />
      <UseCases />
      <Process />
      <Difference />
      <Faq />
      <FinalCta />
    </main>
  );
}
