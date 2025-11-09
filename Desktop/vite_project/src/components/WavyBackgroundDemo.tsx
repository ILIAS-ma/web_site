"use client";

import { WavyBackground } from "../components/wavy-background";
import ShinyText from "./ShinyText";

export function WavyBackgroundDemo() {
  return (
    <WavyBackground className="w-full mx-auto pb-20 md:pb-40">
      <div className="px-4 sm:px-6 md:px-8">
        <p className="text-2xl sm:text-3xl md:text-6xl lg:text-8xl text-black font-bold inter-var text-center leading-tight">
          <ShinyText text="Ilias Bounabat" speed={3} />
        </p>
        <p className="text-sm sm:text-base md:text-lg mt-2 md:mt-4 text-blue-200 inter-var text-center">
          Développeur Full-Stack
        </p>
      </div>
    </WavyBackground>
  );
}
