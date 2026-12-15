import Image from "next/image";

import SectionWrapper from "@/components/wrappers/SectionWrapper";
import { HandDrawnStar } from "@/components/icons/Icons";
import { familyData } from "@/constants/FamilyData";

interface FamilyPatronsProps {
    className?: string;
}

// Mobile: 1 col, Tablet: 2 cols, Desktop: 4 cols
// Prioritize only first 2 patrons (first row on mobile/tablet)
const PRIORITY_COUNT = 2;

export default function FamilyPatrons({ className }: FamilyPatronsProps) {
    return (
        <SectionWrapper
            className={`py-16 md:py-24 bg-transparent ${className}`}
            contentClassName="px-6"
        >
            <div className="flex flex-col items-center text-center mb-10 md:mb-14">
                <h2 className="font-roboto-condensed text-3xl sm:text-4xl md:text-5xl font-bold uppercase text-[#252525]">
                    {familyData.patronsSection.headingA}{" "}
                    <span className="text-[#513081]">
                        {familyData.patronsSection.headingB}
                    </span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-black/60 font-medium max-w-2xl">
                    {familyData.patronsSection.description}
                </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {familyData.patrons.map((patron, index) => (
                    <li key={patron.name}>
                        <article className="group h-full flex flex-col items-center gap-4 rounded-3xl border-2 border-black bg-white/30 p-8 text-center shadow-[6px_6px_0_0_#252525] transition-transform duration-300 hover:-translate-y-2">
                            {patron.photo ? (
                                <div className="relative aspect-square w-full max-w-[220px] overflow-hidden rounded-2xl border-2 border-black bg-white/20">
                                    <Image
                                        src={patron.photo}
                                        alt={patron.name}
                                        fill
                                        priority={index < PRIORITY_COUNT}
                                        loading={index >= PRIORITY_COUNT ? "lazy" : undefined}
                                        fetchPriority={index < PRIORITY_COUNT ? "high" : "low"}
                                        decoding="async"
                                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 260px"
                                        className="object-cover object-[center_top]"
                                        placeholder="blur"
                                        blurDataURL="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAG1pYXAAAAAAAAAAAAAAAQAAAQAAAAAAAAAAAAAAAQAAADQ="
                                    />
                                </div>
                            ) : (
                                <HandDrawnStar className="h-12 w-12 text-[#F4D21F] drop-shadow-[2px_2px_0_rgba(0,0,0,1)] transition-transform duration-500 group-hover:rotate-[25deg]" />
                            )}
                            <div>
                                <h3 className="font-roboto-condensed text-xl font-bold uppercase leading-snug tracking-wide text-[#252525]">
                                    {patron.name}
                                </h3>
                                <p className="mt-2 inline-block rounded-full border-2 border-black bg-[#513081]/70 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFEDE0]">
                                    {patron.role}
                                </p>
                            </div>
                        </article>
                    </li>
                ))}
            </ul>
        </SectionWrapper>
    );
}
