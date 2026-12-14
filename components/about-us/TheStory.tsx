"use client";

import { useEffect, useRef, useState } from "react";
import { FlipText } from "@/components/ui/flip-text";
import SectionWrapper from "@/components/wrappers/SectionWrapper";

function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export default function TheStory() {
  const left = useReveal();
  const right = useReveal(0.2);

  return (
    <SectionWrapper className="py-12 sm:py-16 md:py-20 lg:py-28 bg-transparent px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row lg:flex-row gap-8 md:gap-12 lg:gap-16 items-start">
          {/* Left Side: Typography / Date */}
          <div
            ref={left.ref}
            className={`w-full md:w-1/3 lg:w-1/4 flex flex-col items-start md:items-center text-center md:text-left transition-all duration-1000 ease-out ${left.visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
              }`}
          >
            <div
              className="font-roboto-condensed text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] xl:text-[12rem] font-bold leading-none text-[#252525]/10"
              style={{ WebkitTextStroke: "2px #513081" }}
            >
              2017
            </div>
            <h2 className="font-roboto-condensed text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide text-[#513081] mt-2 md:-mt-4 lg:-mt-8 ml-0 md:ml-4 z-10 relative bg-[#FFEDE0] px-3 md:px-4 py-1.5 md:py-2 border-2 border-black rounded-xl shadow-[4px_4px_0_0_#252525] sm:shadow-[6px_6px_0_0_#252525] w-fit">
              <FlipText duration={1.5} delay={0.2}>
                THE INCEPTION
              </FlipText>
            </h2>
          </div>

          {/* Right Side: Narrative */}
          <div
            ref={right.ref}
            className={`w-full md:w-2/3 lg:w-3/4 flex flex-col gap-6 md:gap-8 transition-all duration-1000 ease-out delay-200 ${right.visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
              }`}
          >
            <div className="rounded-[24px] md:rounded-[34px] border-2 border-[#252525] bg-white p-6 md:p-8 lg:p-12 shadow-[6px_6px_0_0_#252525] md:shadow-[8px_8px_0_0_#252525] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-[#F4D21F] rounded-bl-full -mr-12 md:-mr-16 -mt-12 md:-mt-16 border-l-2 border-b-2 border-black z-0" />

              <div className="relative z-10 text-base sm:text-[1rem] md:text-[1.1rem] lg:text-[1.2rem] leading-relaxed text-black/90 space-y-4 md:space-y-6">
                <p>
                  <span className="font-bold text-[#513081] text-xl sm:text-2xl">
                    Pragya,
                  </span>{" "}
                  the official quiz club of the University of Engineering and Management, Kolkata, built on a rich legacy of curiosity, knowledge, and a strong quizzing culture. For years, the club was nurtured and run by generations of dedicated alumni, whose passion and contributions laid the foundation for the community it is today. In 2022, this legacy took a new form with the birth of Jigisha, the annual quiz festival of UEM Kolkata.
                </p>
                <p>
                  What began as a humble initiative soon grew into a highly anticipated event on the quizzing calendar, bringing together thousands of participants from schools and colleges across the state. With diverse formats ranging from general knowledge to pop culture, sports, technology, and specialised themes, Jigisha continues to carry forward Pragya&apos;s spirit while creating its own legacy for generations of quizzers to come.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
