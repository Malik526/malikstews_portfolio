/**
 * ResourceHero.tsx
 * Intro section shared by every /free-stuff resource page: label, headline,
 * subtext, an "Includes" checklist, and optional closing notes.
 * Props: content (copy for one resource).
 */

import React from "react";

export interface ResourceHeroContent {
  label: string;
  headline: string;
  subtext: string;
  includes: string[];
  notes?: string[];
}

const ResourceHero: React.FC<{ content: ResourceHeroContent }> = ({ content }) => {
  return (
    <section className="px-margin-mobile md:px-margin-desktop pt-12 pb-8">
      <div className="max-w-max-width mx-auto">
        <div className="max-w-2xl">
          <p className="font-label-mono text-label-mono text-secondary tracking-widest mb-4">{content.label}</p>
          <h1 className="font-headline-lg text-headline-lg text-primary mb-4">{content.headline}</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">{content.subtext}</p>
          <ul className="flex flex-col gap-2">
            {content.includes.map((item) => (
              <li key={item} className="flex items-center gap-3 font-body-md text-body-md text-on-surface">
                <span className="material-symbols-outlined text-[18px] text-secondary">check</span>
                {item}
              </li>
            ))}
          </ul>
          {content.notes?.map((note, i) => (
            <p key={note} className={`font-body-md text-body-md text-on-surface-variant ${i === 0 ? "mt-8" : "mt-4"}`}>
              {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResourceHero;
