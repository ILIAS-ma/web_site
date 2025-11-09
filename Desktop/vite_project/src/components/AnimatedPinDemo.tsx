"use client";
import React from "react";
import { PinContainer } from "./3d-pin";
import ShinyText from "./ShinyText";
import TextType from "./TextType";

export function AnimatedPinDemo() {
  const cards = [
    {
      title: "Portfolio",
      href: "https://github.com",
      heading: "Mon Portfolio",
      description: "Découvrez mes projets et réalisations.",
      gradient: "from-blue-500 via-purple-500 to-indigo-500"
    },
    {
      title: "Projets",
      href: "https://github.com", 
      heading: "Mes Projets",
      description: "Explorez mes applications et expériences interactives.",
      gradient: "from-green-500 via-teal-500 to-cyan-500"
    },
    {
      title: "Contact",
      href: "#contact",
      heading: "Contactez-moi", 
      description: "Discutons ensemble de vos idées ou besoins.",
      gradient: "from-orange-500 via-red-500 to-pink-500"
    },
    {
      title: "À propos",
      href: "#about",
      heading: "À propos de moi",
      description: "Découvrez mon parcours et mes compétences.",
      gradient: "from-purple-500 via-pink-500 to-rose-500"
    }
  ];

  return (
    <div className="h-[45rem] w-full flex flex-col items-center justify-center p-10">
      {/* Titre avec effet shiny */}
      <div className="mb-50 text-center mt-[25px]">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <ShinyText text="Mes Réalisations" speed={3} />
        </h2>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 w-full max-w-[100rem]">
        {cards.map((card, index) => (
          <PinContainer
            key={index}
            title={card.title}
            href={card.href}
          >
            <div className="flex basis-full flex-col tracking-tight text-slate-100/50 w-70 h-[25rem]">
              {/* Image en haut */}
              <div className={`w-full h-48 rounded-t-lg bg-gradient-to-br ${card.gradient}`} />
              
              {/* Contenu texte */}
              <div className="flex-1 p-4 flex flex-col justify-center">
                <h3 className="max-w-xs !pb-2 !m-0 font-bold text-base">
                  <ShinyText text={card.heading} speed={2} />
                </h3>
                <div className="text-base !m-0 !p-0 font-normal">
                  <span className="text-slate-500">
                    {card.description}
                  </span>
                </div>
              </div>
            </div>
          </PinContainer>
        ))}
      </div>
    </div>
  );
}
