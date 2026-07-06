import { SiteHeader } from "@/components/sections/site-header";
import { Hero } from "@/components/sections/hero";
import { NfcFlow } from "@/components/sections/nfc-flow";
import { SolutionsBento } from "@/components/sections/solutions-bento";
import { Showcase } from "@/components/sections/showcase";
import { ContactCta } from "@/components/sections/contact-cta";

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-[#050505] text-foreground">
      <SiteHeader />
      <Hero />
      <NfcFlow />
      <SolutionsBento />
      <Showcase />
      <ContactCta />
    </main>
  );
}
