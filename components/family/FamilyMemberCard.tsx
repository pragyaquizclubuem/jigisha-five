import Image from "next/image";
import type { FamilyMember } from "@/constants/FamilyData";

/** Deterministic card tints so a member always gets the same subtle colour. */
// const cardThemes = [
//     { tint: "bg-[#D7ABFF]/30", text: "text-[#252525]" },
//     { tint: "bg-white/30", text: "text-[#513081]" },
//     { tint: "bg-[#F4D21F]/25", text: "text-[#252525]" },
//     { tint: "bg-[#EADDFF]/40", text: "text-[#252525]" },
// ];
const cardThemes = [
    { tint: "bg-[#F3DDEB]", text: "text-[#252525]" },
    { tint: "bg-[#FFF8F0]", text: "text-[#513081]" },
    { tint: "bg-[#FFF0A8]", text: "text-[#252525]" },
    { tint: "bg-[#EADDFF]", text: "text-[#252525]" },
];

function getInitials(name: string): string {
    const words = name.split(" ").filter(Boolean);
    const first = words[0]?.charAt(0) ?? "";
    const last = words.length > 1 ? words[words.length - 1].charAt(0) : "";
    return `${first}${last}`.toUpperCase();
}

interface FamilyMemberCardProps {
    member: FamilyMember;
    index: number;
}

export default function FamilyMemberCard({
    member,
    index,
}: FamilyMemberCardProps) {
    const theme = cardThemes[index % cardThemes.length];

    return (
        <li>
            <article
                className={`group h-full flex flex-col rounded-2xl border-2 border-black shadow-[4px_4px_0_0_#252525] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-[-1deg] ${theme.tint}`}
            >
                {member.photo ? (
                    <div className="relative aspect-square overflow-hidden rounded-t-[14px] border-b-2 border-black bg-white/20">
                        <Image
                            src={member.photo}
                            alt={member.name}
                            fill
                            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                            className="object-cover"
                        />
                    </div>
                ) : (
                    <div
                        className={`flex aspect-square items-center justify-center border-b-2 border-black bg-[#513081]/10`}
                        aria-hidden="true"
                    >
                        <span className="font-roboto-condensed text-4xl sm:text-5xl font-bold text-[#513081]">
                            {getInitials(member.name)}
                        </span>
                    </div>
                )}

                <div className="flex flex-1 flex-col items-center gap-1 px-3 py-4 text-center">
                    <h3
                        className={`font-roboto-condensed text-base sm:text-lg font-bold uppercase leading-tight tracking-wide ${theme.text}`}
                    >
                        {member.name}
                    </h3>
                    {/* {member.role ? (
                        <p className="text-xs font-semibold uppercase tracking-wider text-black/60">
                            {member.role}
                        </p>
                    ) : (
                        <HandDrawnSparkle className="mt-1 h-4 w-4 text-[#513081] opacity-70" />
                    )} */}
                    {member.role && (
                        <p className="text-xs font-semibold uppercase tracking-wider text-black/60">
                            {member.role}
                        </p>
                    )}
                </div>
            </article>
        </li>
    );
}
