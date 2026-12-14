import SectionWrapper from "@/components/wrappers/SectionWrapper";
import PartnerCard from "@/components/partners/PartnerCard";
import { partnerCategories } from "@/constants/PartnersData";

const CATEGORY_ACCENT_BAR: Record<string, string> = {
  "#513081": "bg-[#513081]",
  "#F4D21F": "bg-[#F4D21F]",
  "#252525": "bg-[#252525]",
};

/**
 * Displays partner logo grids grouped by partnership category.
 */
export default function PartnersShowcase() {
  return (
    <SectionWrapper
      className="bg-transparent"
      contentClassName="py-6 md:py-10"
    >
      <div className="space-y-14 md:space-y-20">
        {partnerCategories.map((category) => {
          const barClass =
            CATEGORY_ACCENT_BAR[category.accentColor] ?? "bg-[#513081]";

          return (
            <div key={category.id}>
              <h2 className="font-roboto-condensed text-2xl sm:text-3xl md:text-4xl font-black uppercase text-[#252525] mb-6 md:mb-8 flex items-center gap-4">
                <span
                  className={`w-10 sm:w-16 h-1 shrink-0 rounded-full ${barClass}`}
                  aria-hidden="true"
                />
                <span>{category.title}</span>
              </h2>

              <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-7">
                {category.partners.map((partner) => (
                  <div
                    key={partner.id}
                    className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1.125rem)] lg:w-[calc(25%-1.3125rem)]"
                  >
                    <PartnerCard partner={partner} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
