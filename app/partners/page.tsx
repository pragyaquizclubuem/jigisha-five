import PartnersPage from "@/components/pages/PartnersPage";
import { constructMetadata } from "@/constants/MetaData";

export const metadata = constructMetadata({
  title: "Partners",
  description:
    "Explore the brands, media houses, institutions, and community partners who have collaborated with JIGISHA 5.0.",
});

export default function Page() {
  return <PartnersPage />;
}
