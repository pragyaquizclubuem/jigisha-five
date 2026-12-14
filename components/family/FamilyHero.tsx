import { FlowerIcon, HandDrawnStar, HandDrawnSparkle } from "@/components/icons/Icons";
import SectionWrapper from "@/components/wrappers/SectionWrapper";
import { familyData, familyMemberCount } from "@/constants/FamilyData";

export default function FamilyHero() {
  return (
    <SectionWrapper
      fullBleed
      // className="relative overflow-hidden border-b-2 border-black"
      className="relative overflow-hidden bg-transparent"
      contentClassName="relative py-20 md:py-28 px-6"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 z-0 mix-blend-overlay opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-[18%] left-[8%] md:left-[14%] animate-bounce opacity-70" aria-hidden="true">
        <HandDrawnStar className="w-10 h-10 md:w-16 md:h-16 text-[#513081] rotate-12" />
      </div>
      <div className="absolute top-[30%] right-[6%] md:right-[14%] animate-pulse opacity-60" aria-hidden="true">
        <HandDrawnSparkle className="w-8 h-8 md:w-12 md:h-12 text-[#c77dff]" />
      </div>
      <div className="absolute bottom-[18%] left-[12%] md:left-[26%] animate-pulse opacity-80" aria-hidden="true">
        <HandDrawnSparkle className="w-6 h-6 md:w-10 md:h-10 text-[#513081] rotate-[25deg]" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-3 px-4 py-2 mb-8 border-2 border-black rounded-full bg-[#F4D21F] text-black shadow-[4px_4px_0_0_#000]">
          <FlowerIcon className="h-5 w-5 animate-[spin_4s_linear_infinite]" />
          <span className="font-roboto-condensed font-bold uppercase tracking-wider text-sm">
            {familyData.hero.badge}
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-roboto-condensed text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase leading-[0.9] tracking-tight text-[#252525]">
          {familyData.hero.headingA}{" "}
          <span className="text-[#513081] drop-shadow-[4px_4px_0_rgba(0,0,0,0.3)]">
            {familyData.hero.headingB}
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-base sm:text-lg md:text-xl leading-relaxed text-black/80 font-medium max-w-2xl">
          {familyData.hero.description}
        </p>

        {/* Member count */}
        <div className="mt-8 inline-flex items-center gap-2 px-5 py-2 border-2 border-black rounded-full bg-[#FFEDE0] shadow-[4px_4px_0_0_#252525]">
          <span className="font-roboto-condensed text-2xl font-bold leading-none text-[#513081]">
            {familyMemberCount}+
          </span>
          <span className="font-bold uppercase tracking-wider text-xs text-[#252525]">
            {familyData.hero.memberCountLabel}
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
}
