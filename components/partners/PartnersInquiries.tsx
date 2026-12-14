import Link from "next/link";
import SectionWrapper from "@/components/wrappers/SectionWrapper";
import { ArrowRightIcon, MailIcon } from "@/components/icons/Icons";
import { partnersPageContent } from "@/constants/PartnersData";

/**
 * Partnership inquiries call-to-action section at the bottom of the Partners page.
 */
export default function PartnersInquiries() {
  const { heading, description, email, ctaLabel, ctaHref } =
    partnersPageContent.inquiries;

  return (
    <SectionWrapper
      className="bg-transparent"
      contentClassName="pt-12 pb-8 md:pt-16 md:pb-12"
    >
      <div className="max-w-4xl mx-auto rounded-3xl border-4 border-black bg-[#EADDFF] p-7 sm:p-10 md:p-12 shadow-[6px_6px_0_0_#000] text-center">
        <h2 className="font-roboto-condensed text-2xl sm:text-3xl md:text-4xl font-black uppercase text-[#252525] mb-4">
          {heading}
        </h2>

        <p className="font-body text-base sm:text-lg md:text-xl max-w-2xl mx-auto text-[#252525]/80 leading-relaxed font-medium mb-8">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2.5 rounded-full border-2 border-black bg-white px-6 py-3 font-roboto-condensed text-sm sm:text-base font-bold uppercase tracking-wider text-[#252525] shadow-[4px_4px_0_0_#000] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F4D21F] hover:shadow-[6px_6px_0_0_#000]"
          >
            <MailIcon className="w-5 h-5" />
            <span>{email}</span>
          </a>

          <Link
            href={ctaHref}
            className="group inline-flex items-center gap-2.5 rounded-full border-2 border-black bg-[#513081] px-6 py-3 font-roboto-condensed text-sm sm:text-base font-bold uppercase tracking-wider text-[#FFEDE0] shadow-[4px_4px_0_0_#000] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#252525] hover:shadow-[6px_6px_0_0_#F4D21F]"
          >
            <span>{ctaLabel}</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
