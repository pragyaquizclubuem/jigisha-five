"use client";

import SectionWrapper from "@/components/wrappers/SectionWrapper";
import {
    MailIcon,
    PhoneIcon,
    FlowerIcon,
} from "@/components/icons/Icons";

export default function ContactForm() {
    return (
        <SectionWrapper className="bg-transparent pt-8 pb-12 md:pt-12 md:pb-16 relative overflow-hidden">
            <div className="relative z-10">
                {/* Hero Header */}
                <div className="text-center mb-10 max-w-3xl mx-auto">
                    <div className="inline-flex items-center gap-2 mb-4 bg-[#F4D21F] text-black px-4 py-2 border-2 border-black rounded-full shadow-[4px_4px_0_0_#000]">
                        <FlowerIcon className="w-4 h-4 animate-[spin_6s_linear_infinite]" />
                        <span className="font-roboto-condensed font-bold text-xs sm:text-sm uppercase tracking-[0.2em]">
                            Let&apos;s Connect!
                        </span>
                    </div>

                    <h1 className="font-roboto-condensed text-4xl sm:text-5xl md:text-6xl font-bold uppercase leading-[1.05] tracking-tight text-[#252525] mb-6">
                        Every Great Question{" "}
                        <span className="text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] bg-[#513081] px-4 py-1 border-4 border-black shadow-[6px_6px_0_0_#000] inline-block -rotate-1 mt-2 sm:mt-0">
                            Deserves an Answer.
                        </span>
                    </h1>

                    <p className="text-base sm:text-lg text-[#252525]/90 font-medium leading-relaxed mb-3">
                        Have questions about <span className="font-bold text-[#513081]">JIGISHA 5.0</span>? Need help with registrations, event details, participation, or collaborations? We&apos;re just a message away!
                    </p>
                    <p className="text-sm sm:text-base text-[#252525]/80 font-medium leading-relaxed">
                        Whether you&apos;re a quiz enthusiast, a participating school, a curious mind, or a potential partner, we&apos;re always happy to hear from you.
                    </p>
                </div>

                {/* Direct Contact Cards (Email & Phone) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {/* Email Card */}
                    <div className="bg-white border-4 border-black p-5 sm:p-6 rounded-2xl shadow-[6px_6px_0_0_#000] hover:shadow-[10px_10px_0_0_#000] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-4 md:gap-6">
                        <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 bg-[#F4D21F] border-2 border-black rounded-xl flex items-center justify-center shadow-[4px_4px_0_0_#000] group-hover:rotate-12 transition-transform">
                            <MailIcon className="w-6 h-6 md:w-8 md:h-8 text-black" />
                        </div>
                        <div className="overflow-hidden">
                            <h2 className="font-roboto-condensed text-xl md:text-2xl font-bold uppercase mb-1 text-black">
                                Email Us
                            </h2>
                            <a
                                href="mailto:contact@pragya.club"
                                className="text-base sm:text-lg md:text-xl font-bold text-black hover:text-[#513081] transition-colors border-b-2 border-transparent hover:border-[#513081] inline-block truncate w-full"
                            >
                                contact@pragya.club
                            </a>
                        </div>
                    </div>

                    {/* Phone Card */}
                    <div className="bg-white border-4 border-black p-5 sm:p-6 rounded-2xl shadow-[6px_6px_0_0_#000] hover:shadow-[10px_10px_0_0_#000] hover:-translate-y-1 transition-all duration-300 group flex items-center gap-4 md:gap-6">
                        <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 bg-[#513081] text-white border-2 border-black rounded-xl flex items-center justify-center shadow-[4px_4px_0_0_#000] group-hover:-rotate-12 transition-transform">
                            <PhoneIcon className="w-6 h-6 md:w-8 md:h-8" />
                        </div>
                        <div className="overflow-hidden">
                            <h2 className="font-roboto-condensed text-xl md:text-2xl font-bold uppercase mb-1 text-black">
                                Call / WhatsApp
                            </h2>
                            <a
                                href="tel:+916291642437"
                                className="text-base sm:text-lg md:text-xl font-bold text-black hover:text-[#513081] transition-colors border-b-2 border-transparent hover:border-[#513081] inline-flex items-center gap-2"
                            >
                                <span className="w-2 h-2 rounded-full bg-[#25D366] border border-black shrink-0" />
                                +91 6291642437
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
