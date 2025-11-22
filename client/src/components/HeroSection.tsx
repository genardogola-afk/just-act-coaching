import { ChevronDown } from "lucide-react";
import logoVideo from "@assets/Official Logo Black2_1763795505253.mp4";

interface HeroSectionProps {
  videoSrc?: string;
}

export default function HeroSection({ videoSrc = logoVideo }: HeroSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      
      <div className="relative z-10 flex h-full flex-col items-center px-4 text-center pt-20">
        <h1 className="font-serif text-6xl font-bold text-white lg:text-7xl mb-6" data-testid="text-hero-title">
          Just Act Coaching
        </h1>
        <p className="text-xl text-white/90 lg:text-2xl max-w-2xl" data-testid="text-hero-tagline">
          Transform Your Performance with Professional Acting Coaching
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white/80" data-testid="icon-scroll-indicator" />
      </div>
    </section>
  );
}
