"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import SectionWrapper from "@/components/wrappers/SectionWrapper";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  content?: React.ReactNode;
  images?: string[];
}

const timelineEvents: TimelineEvent[] = [
  {
    year: "2022",
    title: "The Beginning",
    description:
      "The first-ever Jigisha quiz event was held with a handful of participants.",
    content: (
      <div className="mt-6 rounded-2xl border-2 border-black bg-white p-6 shadow-[4px_4px_0_0_#252525]">
        <p className="text-black/80 font-medium">
          What started in a small classroom with just a few enthusiastic quizzers
          eventually planted the seed for what would become Kolkata&apos;s premier quizzing festival.
        </p>
      </div>
    ),
    images: ["/images/gallery/2022.png"],
  },
  {
    year: "2023",
    title: "Growing Roots",
    description:
      "Jigisha 2.0 expanded to include multiple quiz formats. The event attracted participation from colleges across West Bengal.",
    content: (
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="rounded-xl border-2 border-black bg-[#EADDFF] p-4 shadow-[4px_4px_0_0_#252525]">
          <h4 className="font-bold text-[#513081] mb-1">MELA Quiz</h4>
          <p className="text-sm text-black/70">Music, Entertainment, Literature & Arts</p>
        </div>
        <div className="rounded-xl border-2 border-black bg-[#FFEDE0] p-4 shadow-[4px_4px_0_0_#252525]">
          <h4 className="font-bold text-[#513081] mb-1">Sci-Tech</h4>
          <p className="text-sm text-black/70">Science, Technology & Innovation</p>
        </div>
      </div>
    ),
    images: ["/images/gallery/2023.png"],
  },
  {
    year: "2024",
    title: "Going Big",
    description:
      "With a massive 3,000+ footfall, Jigisha 3.0 put UEM Kolkata on the national quizzing map. Many renowned figures from the city were invited.",
    content: (
      <div className="mt-6 overflow-hidden rounded-2xl border-2 border-black shadow-[4px_4px_0_0_#252525]">
        <div className="bg-[#252525] p-6 text-[#FFEDE0]">
          <div className="text-4xl font-bold font-roboto-condensed mb-2">3,000+</div>
          <div className="text-sm uppercase tracking-widest opacity-80">Participants in 2024</div>
        </div>
      </div>
    ),
    images: ["/images/gallery/2024.png", "/images/gallery/20242.jpeg"],
  },
  {
    year: "2025",
    title: "Rising Legacy",
    description:
      "With Jigisha 4.0, a new tradition was born as the festival celebrated Durga Puja for the very first time.",
    content: (
      <div className="mt-6 rounded-2xl border-2 border-black bg-white p-6 shadow-[4px_4px_0_0_#252525]">
        <p className="text-black/80 font-medium">
          The roots grew deeper, the legacy rose higher.
        </p>
      </div>
    ),
    images: ["/images/gallery/Pragya_Team.avif"],
  },
  {
    year: "2027",
    title: "The Grand Return",
    description:
      "After every challenge, every pause, and every setback, Jigisha came back stronger. Jigisha 5.0 stands as a testament to that spirit, featuring 6 distinct quizzes, a prize pool exceeding ₹75,000, and an expected footfall of 5,000+.",
    content: (
      <>
        <div className="mt-6 rounded-2xl border-2 border-black bg-[#F4D21F] p-6 shadow-[4px_4px_0_0_#252525]">
          <p className="text-[#252525] font-bold text-lg">
            &ldquo;The comeback is always stronger than the setback.&rdquo;
          </p>
          <p className="text-[#252525]/80 text-sm mt-2 font-medium">
            — We introduced Jigisha's first ever winter edition, marking a new chapter in our growing legacy.
          </p>
        </div>
        <div className="mt-6 rounded-2xl border-2 border-black bg-[#EADDFF] shadow-[4px_4px_0_0_#252525] overflow-hidden">
          <div className="bg-[#513081] p-4 text-white flex items-center justify-between border-b-2 border-black">
            <h4 className="font-bold text-xl md:text-2xl font-roboto-condensed uppercase tracking-wide">Prize Pool</h4>
            <div className="bg-[#F4D21F] text-black px-3 py-1 rounded-full font-bold text-xs uppercase tracking-wider">Record Breaking</div>
          </div>
          <div className="p-6 md:p-8 flex flex-col items-center justify-center text-center">
            <div className="text-5xl md:text-7xl font-bold font-roboto-condensed text-[#252525] drop-shadow-sm">
              ₹75,000<span className="text-[#513081]">+</span>
            </div>
            <p className="text-base md:text-lg text-black/80 font-bold uppercase tracking-[0.2em] mt-4">
              The stakes have never been higher
            </p>
          </div>
        </div>
      </>
    ),
    images: ["/images/gallery/neon_sign.png"],
  },
];

export default function AboutTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new ResizeObserver(() => {
      if (ref.current) {
        setHeight(ref.current.getBoundingClientRect().height);
      }
    });

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <SectionWrapper className="w-full font-sans bg-transparent px-4 sm:px-6 md:px-8 lg:px-10">
      <div ref={containerRef}>
        <div className="max-w-7xl mx-auto pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6rem] 2xl:text-[7rem] font-bold uppercase leading-[0.85] tracking-tight text-[#252525] mb-4 sm:mb-6 flex items-center gap-2 flex-wrap">
            <span className="text-[#252525] drop-shadow-[3px_3px_0_rgba(217,0,255,0.4)] sm:drop-shadow-[4px_4px_0_rgba(217,0,255,0.4)] mr-2 sm:mr-4 tracking-wider">OUR</span>
            <span className="text-[#513081] drop-shadow-[3px_3px_0_#252525] sm:drop-shadow-[4px_4px_0_#252525] tracking-wider">JOURNEY</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl font-body max-w-2xl mx-auto text-[#252525] font-bold leading-relaxed">
            From a small college quiz to one of Kolkata&apos;s premier quizzing destinations.
            Here&apos;s a timeline of our growth over the years.
          </p>
        </div>

        <div ref={ref} className="relative max-w-7xl mx-auto pb-12 sm:pb-16 md:pb-20">
          {timelineEvents.map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row justify-start gap-4 sm:pt-8 md:pt-12 lg:pt-16"
            >
              <div className="sticky flex flex-col sm:flex-row z-40 items-center top-24 sm:top-32 self-start max-w-xs lg:max-w-sm sm:w-full shrink-0">
                <div className="h-8 sm:h-10 absolute left-2 sm:left-3 w-8 sm:w-10 rounded-full bg-white flex items-center justify-center border-2 border-black">
                  <div className="h-3 w-3 sm:h-4 sm:w-4 rounded-full bg-[#EADDFF] border-2 border-[#513081] p-1.5 sm:p-2" />
                </div>
                <h3 className="hidden sm:block text-lg sm:text-xl md:text-3xl lg:text-5xl xl:text-6xl font-bold font-roboto-condensed text-black/10 tracking-tighter sm:pl-16"
                  style={{ WebkitTextStroke: "1px #513081" }}>
                  {item.year}
                </h3>
              </div>

              <div className="relative pl-16 sm:pl-20 pr-4 w-full sm:pl-4">
                <h3 className="sm:hidden block text-3xl sm:text-4xl mb-3 text-left font-bold font-roboto-condensed text-[#513081]">
                  {item.year}
                </h3>
                <h4 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#252525] uppercase font-roboto-condensed mb-3 sm:mb-4">
                  {item.title}
                </h4>
                <p className="text-black/70 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
                  {item.description}
                </p>
                {item.content}{" "}
                {item.images && item.images.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
                    {item.images.map((img, i) => (
                      <div key={i} className="relative aspect-video rounded-lg sm:rounded-xl overflow-hidden border-2 border-black shadow-[3px_3px_0_0_#252525] sm:shadow-[4px_4px_0_0_#252525]">
                        <Image src={img} alt={`${item.title} image`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div
            style={{
              height: height + "px",
            }}
            className="absolute left-6 sm:left-8 md:left-10 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-black/10 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
          >
            <motion.div
              style={{
                height: heightTransform,
                opacity: opacityTransform,
              }}
              className="absolute inset-x-0 top-0  w-[2px] bg-gradient-to-t from-[#513081] via-[#c77dff] to-transparent from-[0%] via-[10%] rounded-full"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
