"use client";

import { Reveal } from "./Reveal";

export default function SectionHeading({
  index,
  kicker,
  title,
  accent,
}: {
  index: string;
  kicker: string;
  title: string;
  /** Word(s) within the title to render in serif-italic gold. */
  accent?: string;
}) {
  const renderTitle = () => {
    if (!accent || !title.includes(accent)) {
      return <span className="text-ivory-gradient">{title}</span>;
    }
    const [before, after] = title.split(accent);
    return (
      <>
        <span className="text-ivory-gradient">{before}</span>
        <em className="font-display italic font-normal text-gold-gradient">{accent}</em>
        <span className="text-ivory-gradient">{after}</span>
      </>
    );
  };

  return (
    <div className="mb-16 md:mb-20">
      <Reveal>
        <div className="flex items-center gap-4 mb-5">
          <span className="font-mono text-[11px] text-primary/80 tracking-[0.3em]">
            {index}
          </span>
          <span className="gold-hairline w-16" />
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
            {kicker}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.02]">
          {renderTitle()}
        </h2>
      </Reveal>
    </div>
  );
}
