"use client";

import React from "react";

export type AppleCard = {
  category: string;
  title: string;
  src: string;
  content?: React.ReactNode;
};

export function Carousel({ items }: { items: React.ReactNode[] }) {
  return (
    <div
      className="w-full overflow-x-auto overflow-y-hidden"
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      <div
        className="flex gap-6 px-4 md:px-8 snap-x snap-mandatory"
        role="list"
        aria-label="Apple cards carousel"
      >
        {items.map((node, i) => (
          <div key={i} className="snap-start flex-shrink-0 w-[90%] md:w-[720px]">
            {node}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Card({
  card,
  index,
  layout,
}: {
  card: AppleCard;
  index: number;
  layout?: boolean;
}) {
  return (
    <article
      aria-roledescription="slide"
      aria-label={`${index + 1}. ${card.title}`}
      className="rounded-3xl bg-[#0b1220] text-white border border-white/10 shadow-xl overflow-hidden"
    >
      <div className="relative w-full h-[220px] md:h-[320px] overflow-hidden">
        <img
          src={card.src}
          alt={card.title}
          className="w-full h-full object-cover opacity-90"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <div className="p-6 md:p-8 space-y-2">
        <p className="text-xs uppercase tracking-widest text-white/70">{card.category}</p>
        <h3 className="text-2xl md:text-3xl font-semibold leading-tight">{card.title}</h3>
      </div>
      {card.content ? <div className="px-6 md:px-8 pb-8">{card.content}</div> : null}
    </article>
  );
}


