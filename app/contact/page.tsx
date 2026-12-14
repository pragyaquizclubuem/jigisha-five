import ContactPage from "@/components/pages/ContactPage";
import { constructMetadata } from "@/constants/MetaData";

export const metadata = constructMetadata({
  title: "Contact Us",
  description:
    "Have questions about JIGISHA 5.0? Reach out to the Pragya organising team at UEM Kolkata for registrations, rules, school & college participation, or sponsorships.",
});

export default function Page() {
  return <ContactPage />;
}