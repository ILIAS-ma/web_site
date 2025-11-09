"use client";

import { CometCard } from "../components/comet-card";
import ShinyText from "./ShinyText";

export function CometCardDemo() {
  return (
    <section
      className="w-full min-h-screen text-black py-12 md:py-24 flex items-center justify-center overflow-hidden comet-card-demo"
      style={{
        background: '#ffffff'
      }}
    >
      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-10 flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12">
        
        {/* Texte à gauche */}
        <div className="w-full lg:w-1/2 text-center lg:text-left space-y-4 md:space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight text-black tracking-tight" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
            <ShinyText text="À propos de moi" speed={2} />
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-black leading-relaxed opacity-80">
            Je m'appelle <span className="font-semibold text-black"><ShinyText text="Ilias Bounabat" speed={3} /></span>,
            étudiant en 3ᵉ année de Bachelor Coding & Digital Innovation à l'IIM.
            Passionné par le <span className="text-black">développement web</span> et les
            technologies innovantes, je me spécialise dans la création
            d'expériences digitales performantes et intuitives.
          </p>
          <p className="text-sm sm:text-base md:text-lg text-black leading-relaxed opacity-80">
            Je recherche une <span className="font-semibold text-black">alternance en développement web dès septembre 2025</span>,
            afin de continuer à apprendre et contribuer à des projets concrets au sein
            d'une équipe agile.
          </p>
        </div>

        {/* Carte à droite */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <CometCard>
            <div
              className="flex w-64 sm:w-72 md:w-80 flex-col items-stretch rounded-[16px] border border-white/20 bg-white p-6 sm:p-8 shadow-lg backdrop-blur-sm"
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white flex items-center justify-center border border-white/30">
                  <div className="text-2xl sm:text-3xl font-bold text-black">IB</div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-semibold text-white"><ShinyText text="Ilias Bounabat" speed={3} /></div>
                  <div className="text-sm text-white/80 mt-1">Développeur Full-Stack</div>
                </div>
              </div>
            </div>
          </CometCard>
        </div>
      </div>
    </section>
  );
}
