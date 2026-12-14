import PageWrapper from "@/components/wrappers/PageWrapper";
import SquareGridBackground from "@/components/layout/SquareGridBackground";
import PartnersHero from "@/components/partners/PartnersHero";
import PartnersShowcase from "@/components/partners/PartnersShowcase";
import PartnersInquiries from "@/components/partners/PartnersInquiries";

export default function PartnersPage() {
  return (
    <PageWrapper className="pt-6 pb-12 md:pt-10 md:pb-16 relative overflow-hidden">
      <SquareGridBackground />

      <div
        className="absolute top-4 left-4 md:top-10 md:left-10 w-16 h-16 md:w-24 md:h-24 bg-[#e56767] rounded-full border-4 border-black shadow-[4px_4px_0_0_#000] animate-[bounce_5s_infinite]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-4 right-4 md:bottom-10 md:right-10 w-24 h-24 md:w-32 md:h-32 bg-[#2ea71b] rounded-lg border-4 border-black shadow-[6px_6px_0_0_#000] rotate-12 animate-[pulse_3s_infinite]"
        aria-hidden="true"
      />
      <div
        className="absolute top-8 right-8 md:top-12 md:right-12 w-16 h-16 md:w-20 md:h-20 bg-[#F4D21F] border-4 border-black shadow-[4px_4px_0_0_#000] rotate-45 animate-[spin_10s_linear_infinite] hidden md:block"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-6 left-6 md:bottom-16 md:left-16 w-16 h-8 md:w-24 md:h-12 bg-[#6f99c0] border-4 border-black shadow-[4px_4px_0_0_#000] rounded-b-full animate-[bounce_6s_infinite_1s]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col">
        <PartnersHero />
        <PartnersShowcase />
        <PartnersInquiries />
      </div>
    </PageWrapper>
  );
}
