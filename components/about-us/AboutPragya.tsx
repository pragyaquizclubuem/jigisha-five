"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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

export default function AboutPragya() {
  const logo = useReveal(0.1);
  const text = useReveal(0.2);

  return (
    <SectionWrapper
      fullBleed
      className="overflow-hidden relative bg-transparent"
      contentClassName="py-16 md:py-24 px-6"
    >

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-center">
          {/* Logo / Image */}
          <div
            ref={logo.ref}
            className={`w-full md:w-2/5 flex justify-center md:justify-start transition-all duration-1000 ease-out ${
              logo.visible
                ? "opacity-100 scale-100 rotate-0"
                : "opacity-0 scale-75 rotate-[-6deg]"
            }`}
          >
            <div className="relative w-full max-w-md aspect-square mx-auto md:mx-0">
              {/* Deep shadow layer */}
              <div className="absolute inset-0 bg-[#F4D21F] rounded-full translate-x-5 translate-y-5 border-2 border-black shadow-[8px_8px_0_0_rgba(0,0,0,0.1)]" />
              {/* Mid layer - 3D extrusion */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#F4D21F] to-[#e0b800] rounded-full translate-x-2.5 translate-y-2.5 border-2 border-black" />
              {/* Top layer with logo */}
              <div className="absolute inset-0 bg-white rounded-full border-2 border-black flex items-center justify-center p-6 overflow-hidden shadow-[5px_5px_0_0_#252525] hover:shadow-[8px_8px_0_0_#252525] hover:-translate-y-0.5 hover:translate-x-0.5 transition-all duration-500">
                <Image
                  src="/images/logo.avif"
                  alt="Pragya Logo"
                  width={400}
                  height={400}
                  loading="eager"
                  className="object-contain hover:scale-102 transition-transform duration-700 drop-shadow-[0_3px_12px_rgba(81,48,129,0.2)]"
                />
              </div>
              {/* Accent ring */}
              <div className="absolute -inset-2 border-2 border-[#F4D21F] rounded-full opacity-30 animate-pulse" />
            </div>
          </div>

          {/* Text Content */}
          <div
            ref={text.ref}
            className={`w-full md:w-3/5 flex flex-col gap-7 transition-all duration-1000 ease-out delay-200 ${
              text.visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <div className="inline-flex">
              <span className="font-bold text-xs uppercase tracking-[0.2em] bg-[#252525] text-white px-3 py-1 border-2 border-black rounded-md shadow-[2px_2px_0_0_#F4D21F] hover:shadow-[4px_4px_0_0_#F4D21F] hover:-translate-y-0.5 hover:translate-x-0.5 transition-all duration-300">
                The Organizers
              </span>
            </div>

            <h2 className="font-roboto-condensed text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-black uppercase leading-[0.85] tracking-tight text-[#252525] drop-shadow-[3px_3px_0_rgba(217,0,255,0.2)]">
              Pragya
            </h2>

            <p className="text-lg sm:text-xl md:text-2xl font-bold text-[#513081] leading-tight">
              The Official Quiz Club of UEM Kolkata.
            </p>

            <div className="text-sm sm:text-base md:text-lg leading-relaxed text-black/80 space-y-3 font-medium">
              <p>
                Pragya is home to some of Kolkata&apos;s most{" "}
                <strong className="text-[#252525] font-black">Elite Quizzers</strong> and{" "}
                <strong className="text-[#252525] font-black">Quiz-Masters</strong> who have
                conquered national level quizzes. We are a family of individuals
                bound by our insatiable thirst for trivia.
              </p>
              <p>
                Hosting Jigisha is our way of giving back to the quizzing
                circuit. We meticulously curate every question, every round, and
                every format to ensure that participants experience the
                sheer joy of cracking a beautifully crafted fundamental.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
