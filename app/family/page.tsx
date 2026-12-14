import FamilyPage from "@/components/pages/FamilyPage";

import { constructMetadata } from "@/constants/MetaData";

export const metadata = constructMetadata({
    title: "Our Family",
    description:
        "Meet the Pragya family — the patrons, advisors, core team, organisers, designers, developers and members behind Jigisha, the annual quiz festival of UEM Kolkata.",
});

export default function Page() {
    return (
        <FamilyPage />
    );
}
