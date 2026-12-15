import AboutHero from "@/components/about-us/AboutHero";
import TheStory from "@/components/about-us/TheStory";
import AboutPragya from "@/components/about-us/AboutPragya";
import AboutTimeline from "@/components/about-us/AboutTimeline";
import AboutStats from "@/components/about-us/AboutStats";

export default function AboutUsPage() {
  return (
    <div className="relative flex-1 w-full flex flex-col min-h-screen overflow-x-hidden">
      {/* Global grid background - behind all sections */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />
      
      {/* All sections on top of grid */}
      <div className="relative z-10 flex flex-col">
        <AboutHero />
        <TheStory />
        <AboutPragya />
        <AboutTimeline />
        <AboutStats />
      </div>
    </div>
  );
}
