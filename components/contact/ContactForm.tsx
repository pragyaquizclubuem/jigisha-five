"use client";

import SectionWrapper from "@/components/wrappers/SectionWrapper";
import {
    MailIcon,
    PhoneIcon,
    ArrowRightIcon,
    LocationIcon,
    CalendarIcon,
    FlowerIcon,
    HandDrawnQuestionMark,
} from "@/components/icons/Icons";

export default function ContactForm() {
    const queryTopics = [
        "Event registrations and participation",
        "Competition rules and guidelines",
        "School and college participation",
        "Sponsorships and partnerships",
        "General event enquiries",
    ];

    const eventDetails = [
        { label: "Event", value: "JIGISHA 5.0" },
        {
            label: "Organised by",
            value: "University of Engineering and Management, Kolkata",
        },
        { label: "Venue", value: "UEM Kolkata, New Town, Kolkata" },
    ];

    return (
        <SectionWrapper className="bg-transparent pt-8 pb-12 md:pt-12 md:pb-16 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-4 left-4 md:top-10 md:left-10 w-16 h-16 md:w-24 md:h-24 bg-[#F4D21F] rounded-full border-4 border-black shadow-[4px_4px_0_0_#000] animate-[bounce_5s_infinite]" />
            <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 w-24 h-24 md:w-32 md:h-32 bg-[#513081] rounded-lg border-4 border-black shadow-[6px_6px_0_0_#000] rotate-12 animate-[pulse_3s_infinite]" />
            <div className="absolute top-1/2 left-1/4 w-10 h-10 md:w-16 md:h-16 bg-[#25D366] rounded-full border-4 border-black shadow-[4px_4px_0_0_#000] animate-[bounce_4s_infinite_0.5s] hidden sm:block" />
            <div className="absolute top-8 right-8 md:top-12 md:right-12 w-16 h-16 md:w-20 md:h-20 bg-white border-4 border-black shadow-[4px_4px_0_0_#000] rotate-45 animate-[spin_10s_linear_infinite] hidden md:block" />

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

                {/* Get in Touch (Event Info) & Have a Question? */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
                    {/* Get in Touch Card */}
                    <div className="bg-[#EADDFF] border-4 border-black p-6 sm:p-8 rounded-2xl shadow-[6px_6px_0_0_#000] flex flex-col justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-[#513081] text-white px-3.5 py-1.5 rounded-full border-2 border-black shadow-[3px_3px_0_0_#000] mb-4">
                                <LocationIcon className="w-4 h-4" />
                                <span className="font-roboto-condensed font-bold text-xs uppercase tracking-[0.15em]">
                                    Get in Touch
                                </span>
                            </div>
                            <h2 className="font-roboto-condensed text-2xl sm:text-3xl font-bold uppercase text-[#252525] mb-5">
                                Event &amp; Venue Details
                            </h2>

                            <div className="space-y-4">
                                {eventDetails.map((item) => (
                                    <div
                                        key={item.label}
                                        className="bg-white border-2 border-black rounded-xl p-4 shadow-[3px_3px_0_0_#000] flex items-start gap-3"
                                    >
                                        <span className="mt-0.5 w-7 h-7 shrink-0 rounded-lg bg-[#F4D21F] border-2 border-black flex items-center justify-center">
                                            {item.label === "Venue" ? (
                                                <LocationIcon className="w-4 h-4 text-black" />
                                            ) : (
                                                <CalendarIcon className="w-4 h-4 text-black" />
                                            )}
                                        </span>
                                        <div>
                                            <span className="block font-roboto-condensed text-xs font-bold uppercase tracking-wider text-[#513081]">
                                                {item.label}
                                            </span>
                                            <span className="font-bold text-sm sm:text-base text-[#252525]">
                                                {item.value}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Have a Question? Card */}
                    <div className="bg-[#FAF9F6] border-4 border-black p-6 sm:p-8 rounded-2xl shadow-[6px_6px_0_0_#000] flex flex-col justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-[#F4D21F] text-black px-3.5 py-1.5 rounded-full border-2 border-black shadow-[3px_3px_0_0_#000] mb-4">
                                <HandDrawnQuestionMark className="w-4 h-4" />
                                <span className="font-roboto-condensed font-bold text-xs uppercase tracking-[0.15em]">
                                    Have a Question?
                                </span>
                            </div>
                            <h2 className="font-roboto-condensed text-2xl sm:text-3xl font-bold uppercase text-[#252525] mb-2">
                                How We Can Help
                            </h2>
                            <p className="text-sm sm:text-base font-medium text-[#252525]/80 mb-5">
                                Reach out to our organising team for queries regarding:
                            </p>

                            <ul className="space-y-3">
                                {queryTopics.map((topic) => (
                                    <li
                                        key={topic}
                                        className="flex items-center gap-3 bg-white border-2 border-black rounded-xl px-4 py-3 shadow-[3px_3px_0_0_#000]"
                                    >
                                        <span className="w-2.5 h-2.5 rounded-full bg-[#513081] border border-black shrink-0" />
                                        <span className="font-semibold text-sm sm:text-base text-[#252525]">
                                            {topic}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="flex justify-center mt-2 md:mt-0 relative z-20">
                    <a
                        href="#start-chat-section"
                        className="group flex items-center gap-3 md:gap-4 bg-[#252525] text-white px-6 py-4 md:px-10 md:py-5 rounded-full border-4 border-black shadow-[6px_6px_0_0_#F4D21F] md:shadow-[8px_8px_0_0_#F4D21F] hover:shadow-[10px_10px_0_0_#F4D21F] md:hover:shadow-[12px_12px_0_0_#F4D21F] hover:-translate-y-1 transition-all duration-300 max-w-full"
                    >
                        <span className="font-roboto-condensed font-bold text-sm sm:text-base md:text-xl uppercase tracking-widest group-hover:text-[#F4D21F] transition-colors whitespace-nowrap">
                            Drop Us a Message
                        </span>
                        <div className="w-8 h-8 md:w-12 md:h-12 bg-[#F4D21F] text-black border-2 border-black rounded-full flex items-center justify-center shadow-[4px_4px_0_0_#000] group-hover:rotate-45 transition-transform duration-300 shrink-0">
                            <ArrowRightIcon className="w-4 h-4 md:w-6 md:h-6" />
                        </div>
                    </a>
                </div>
            </div>
        </SectionWrapper>
    );
}
