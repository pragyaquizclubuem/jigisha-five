import SectionWrapper from "@/components/wrappers/SectionWrapper";
import { FlowerIcon } from "@/components/icons/Icons";
import { partnersPageContent } from "@/constants/PartnersData";

/**
 * Hero header section for the Partners page.
 */
export default function PartnersHero() {
  return (
    <SectionWrapper
      className="bg-transparent"
      contentClassName="pt-8 pb-8 md:pt-14 md:pb-12 text-center"
    >
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-5 bg-[#F4D21F] text-black px-4 py-1.5 border-2 border-black rounded-full shadow-[4px_4px_0_0_#000]">
          <FlowerIcon className="w-4 h-4 animate-[spin_6s_linear_infinite]" />
          <span className="font-roboto-condensed font-bold text-xs sm:text-sm uppercase tracking-[0.2em]">
            {partnersPageContent.badge}
          </span>
        </div>

        <h1 className="font-roboto-condensed text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.88] tracking-tight text-[#252525] mb-6">
          {partnersPageContent.headingPrefix}
          <br />
          <span className="text-[#513081] drop-shadow-[4px_4px_0_rgba(217,0,255,0.3)]">
            {partnersPageContent.headingHighlight}
          </span>
        </h1>

        <p className="text-base sm:text-xl md:text-2xl font-body max-w-3xl mx-auto text-[#252525]/80 font-medium leading-relaxed">
          {partnersPageContent.description}
        </p>

        <div className="w-32 h-1 bg-gradient-to-r from-[#513081] to-[#F4D21F] mx-auto my-8 md:my-10 rounded-full" />

        <p className="text-base sm:text-lg md:text-xl font-body max-w-2xl mx-auto text-[#252525]/70 leading-relaxed font-medium">
          {partnersPageContent.introLabel}
        </p>
      </div>
    </SectionWrapper>
  );
}
