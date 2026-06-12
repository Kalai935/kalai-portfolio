"use client";

import { BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const CERTIFICATIONS = [
  { issuer: "Amazon", name: "AWS Cloud Practitioner" },
  { issuer: "Google Cloud", name: "Introduction to Generative AI" },
  { issuer: "IBM", name: "Data Science" },
  { issuer: "Microsoft", name: "Introduction to AI Concepts" },
  { issuer: "Deloitte", name: "Data Analytics" },
  { issuer: "Simplilearn", name: "Full Stack Web Development" },
  { issuer: "SkillUP", name: "NLP & Text Mining" },
  { issuer: "Cognitive Class", name: "Machine Learning with Python" },
  { issuer: "Infosys Springboard", name: "Java for Beginners" },
  { issuer: "Simplilearn", name: "Introduction to Data Science" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28 md:py-36 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading
        index="05"
        kicker="Credentials"
        title="Proof of craft."
        accent="craft."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {CERTIFICATIONS.map((cert, i) => (
          <Reveal key={`${cert.issuer}-${cert.name}`} delay={i * 0.05} y={24}>
            <div className="group glass-panel rounded-2xl p-5 h-full hover:border-primary/25 hover:-translate-y-1 transition-all duration-500 ease-luxe">
              <BadgeCheck size={18} className="text-primary/60 group-hover:text-primary transition-colors duration-300 mb-4" />
              <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted mb-1.5">
                {cert.issuer}
              </p>
              <p className="text-sm text-foreground/85 leading-snug">{cert.name}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
