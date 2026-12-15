// import PageWrapper from "@/components/wrappers/PageWrapper";
// import FamilyHero from "@/components/family/FamilyHero";
// import FamilyPatrons from "@/components/family/FamilyPatrons";
// import FamilyMembers from "@/components/family/FamilyMembers";

// export default function FamilyPage() {
//     return (
//         <PageWrapper className="bg-[#FFEDE0]">
//             <FamilyHero />
//             <FamilyPatrons />
//             <FamilyMembers />
//         </PageWrapper>
//     );
// }

import FamilyHero from "@/components/family/FamilyHero";
import FamilyPatrons from "@/components/family/FamilyPatrons";  
import FamilyMembers from "@/components/family/FamilyMembers";

export default function FamilyPage() {
    return (
        <main className="relative isolate overflow-hidden bg-transparent">

            {/* Shared grid background */}
            <div
                className="pointer-events-none absolute inset-0 z-0 opacity-30"
                style={{
                     backgroundImage: `
                          linear-gradient(to right, rgba(0,0,0,0.10) 1px, transparent 1px),
                          linear-gradient(to bottom, rgba(0,0,0,0.10) 1px, transparent 1px)
                      `,
                      backgroundSize: "40px 40px",
                  }}
            />

            {/* Family page content */}
            <div className="relative z-10">
                <FamilyHero />
                <FamilyPatrons className="cv-auto" />
                <FamilyMembers className="cv-auto" />
            </div>

        </main>
    );
}