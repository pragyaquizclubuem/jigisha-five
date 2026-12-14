import Image from "next/image";
import type { PartnerItem } from "@/constants/PartnersData";

interface PartnerCardProps {
  partner: PartnerItem;
}

/**
 * Displays a single partner logo on a high-contrast dark stage with a
 * neo-brutalist border, shadow, and accessible name label.
 */
export default function PartnerCard({ partner }: PartnerCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border-2 border-black bg-[#252525] shadow-[4px_4px_0_0_#000] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[8px_8px_0_0_#513081]">
      <div className="relative flex h-32 sm:h-36 md:h-40 w-full items-center justify-center bg-[#252525] p-4 sm:p-6">
        <Image
          src={partner.logo}
          alt={partner.alt}
          width={partner.width}
          height={partner.height}
          sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 240px"
          className="max-h-20 sm:max-h-24 max-w-[88%] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex min-h-[2.75rem] items-center justify-center border-t-2 border-black bg-[#FFEDE0] px-3 py-2 text-center transition-colors duration-300 group-hover:bg-[#EADDFF]">
        <p className="font-roboto-condensed text-xs sm:text-sm font-bold uppercase tracking-wider leading-snug text-[#252525]">
          {partner.name}
        </p>
      </div>
    </article>
  );
}
