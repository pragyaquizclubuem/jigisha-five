"use client";

import Image from "next/image";
import { FlowerIcon, DoubleDShape } from "@/components/icons/Icons";
import SectionWrapper from "@/components/wrappers/SectionWrapper";
import { useEffect, useRef, useState } from "react";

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

export default function AboutHero() {
  const badge = useReveal();
  const heading = useReveal();
  const paragraph = useReveal(0.2);
  const image = useReveal(0.1);

  return (
    <SectionWrapper
      fullBleed
      className="relative overflow-hidden min-h-[50vh] sm:min-h-[60vh] md:min-h-[70vh]"
      contentClassName="py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
    >

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-16">
        <div className="flex-1 flex flex-col items-start sm:items-center text-center sm:items-start gap-4 sm:gap-6">
          {/* Badge */}
          <div
            ref={badge.ref}
            className={`inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 border-2 border-black rounded-full bg-[#F4D21F] text-black shadow-[3px_3px_0_0_#000] sm:shadow-[4px_4px_0_0_#000] transition-all duration-700 ease-out ${
              badge.visible
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-6 scale-95"
            }`}
          >
            <FlowerIcon className="h-4 w-4 sm:h-5 sm:w-5 animate-[spin_4s_linear_infinite]" />
            <span className="font-roboto-condensed font-bold uppercase tracking-wider text-xs sm:text-sm">
              Discover the Legacy
            </span>
          </div>

          {/* Heading */}
          <div
            ref={heading.ref}
            className={`transition-all duration-1000 ease-out delay-200 w-full ${
              heading.visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <h1 className="font-roboto-condensed text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6rem] 2xl:text-[7rem] font-bold uppercase leading-[0.88] tracking-tight text-[#252525]">
              More Than <br />
              <span className="text-[#513081] drop-shadow-[3px_3px_0_rgba(0,0,0,0.3)] sm:drop-shadow-[4px_4px_0_rgba(0,0,0,0.3)]">
                A Quiz.
              </span>
            </h1>
          </div>

          {/* Paragraph */}
          <div
            ref={paragraph.ref}
            className={`transition-all duration-700 ease-out delay-500 w-full max-w-xl sm:max-w-2xl ${
              paragraph.visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl leading-relaxed text-black/80 font-medium">
              Jigisha is the ultimate celebration of intellect, curiosity, and
              the unyielding spirit of quizzing. Hosted by Pragya, UEM Kolkata.
            </p>
          </div>
        </div>

        {/* Image Stack */}
        <div
          ref={image.ref}
          className={`relative w-full sm:max-w-md md:max-w-lg lg:max-w-xl aspect-square sm:aspect-auto sm:h-[350px] md:h-[450px] lg:h-[500px] shrink-0 transition-all duration-1000 ease-out delay-300 ${
            image.visible
              ? "opacity-100 translate-x-0 rotate-0"
              : "opacity-0 translate-x-16 rotate-3"
          }`}
        >
          <div className="absolute inset-0 bg-[#513081] rounded-[30px] sm:rounded-[40px] rotate-[-6deg] border-2 border-black shadow-[6px_6px_0_0_#000] sm:shadow-[8px_8px_0_0_#000] transition-transform hover:rotate-[-2deg] duration-500" />
          <div className="absolute inset-0 bg-[#FFEDE0] rounded-[30px] sm:rounded-[40px] rotate-[3deg] border-2 border-black overflow-hidden z-10 transition-transform hover:rotate-[0deg] duration-500">
            <Image
              src="/images/Pragya_Team.avif"
              alt="Pragya Team"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <DoubleDShape className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 w-16 h-16 sm:w-24 sm:h-24 text-[#F4D21F] z-20 drop-shadow-[3px_3px_0_rgba(0,0,0,1)] sm:drop-shadow-[4px_4px_0_rgba(0,0,0,1)] animate-bounce" />
        </div>
      </div>
    </SectionWrapper>
  );
}
