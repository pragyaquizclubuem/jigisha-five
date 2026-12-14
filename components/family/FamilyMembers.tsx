import SectionWrapper from "@/components/wrappers/SectionWrapper";
import { HandDrawnSparkle } from "@/components/icons/Icons";
import FamilyMemberCard from "@/components/family/FamilyMemberCard";
import { familyData } from "@/constants/FamilyData";

export default function FamilyMembers() {
    return (
        // <SectionWrapper className="py-14 md:py-20" contentClassName="px-6">
        <SectionWrapper className="py-14 md:py-20 bg-transparent" contentClassName="px-6">
            <div className="flex flex-col items-center text-center mb-10 md:mb-14">
                <h2 className="font-roboto-condensed text-3xl sm:text-4xl md:text-5xl font-bold uppercase text-[#252525]">
                    {familyData.membersSection.headingA}{" "}
                    <span className="text-[#513081]">
                        {familyData.membersSection.headingB}
                    </span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-black/60 font-medium max-w-2xl">
                    {familyData.membersSection.description}
                </p>
            </div>

            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                {familyData.members.map((member, index) => (
                    <FamilyMemberCard
                        key={member.name}
                        member={member}
                        index={index}
                    />
                ))}
            </ul>

            <div
                className="mt-10 md:mt-14 flex items-center justify-center gap-3"
                aria-hidden="true"
            >
                <HandDrawnSparkle className="h-5 w-5 text-[#513081]" />
                <div className="h-1 w-24 md:w-40 rounded-full bg-[#513081]/30" />
                <HandDrawnSparkle className="h-5 w-5 text-[#513081]" />
            </div>
        </SectionWrapper>
    );
}
