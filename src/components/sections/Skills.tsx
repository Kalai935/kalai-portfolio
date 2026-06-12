"use client";

import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const MARQUEE_A = [
  "PyTorch", "TensorFlow", "LangGraph", "RAG", "GraphRAG", "Agentic AI",
  "Faster-Whisper", "Deepgram", "ElevenLabs", "Azure OpenAI", "LLM Fine-Tuning",
  "BGE-M3", "RAGAS", "NLP", "Speech Processing",
];

const MARQUEE_B = [
  "React", "Next.js", "TypeScript", "FastAPI", "Node.js", "Three.js",
  "Tailwind CSS", "WebSockets", "WebRTC", "React Native", "Flutter",
  "PostgreSQL", "Qdrant", "Neo4j", "Redis", "MongoDB",
];

const CATEGORIES = [
  {
    label: "AI / ML & Data",
    items: [
      "PyTorch", "TensorFlow", "LLM Integration & Fine-Tuning", "RAG / GraphRAG",
      "LangGraph", "Agentic AI", "NLP", "Speech & Signal Processing",
      "Faster-Whisper", "Deepgram", "ElevenLabs", "BGE-M3", "GROBID", "RAGAS",
    ],
  },
  {
    label: "Languages & Web",
    items: [
      "Python", "TypeScript", "Java", "C++", "React", "Next.js", "Node.js",
      "Express.js", "FastAPI", "Three.js", "Socket.io", "WebRTC / Audio APIs",
      "Tailwind CSS", "JWT Auth", "Dash",
    ],
  },
  {
    label: "Data & Storage",
    items: [
      "PostgreSQL", "MySQL", "MongoDB", "Redis", "Qdrant", "ChromaDB", "Neo4j",
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      "Azure (OpenAI · Speech · PostgreSQL · Blob)", "AWS (EC2 · S3)", "Firebase",
      "Docker", "Azure DevOps", "Dagster", "CI/CD", "Git / GitHub", "Linux",
    ],
  },
  {
    label: "Mobile",
    items: [
      "React Native", "Expo", "Flutter", "Kotlin", "Swift", "Android SDK",
    ],
  },
];

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-3 select-none">
      <div className={`flex w-max gap-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono text-xs tracking-wider px-5 py-2.5 rounded-full glass-panel text-foreground/60 whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-40 overflow-hidden">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <SectionHeading
          index="04"
          kicker="Capabilities"
          title="A deep, working toolkit."
          accent="working"
        />
      </div>

      {/* Edge-to-edge marquees */}
      <Reveal y={20}>
        <div className="relative mb-16 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <MarqueeRow items={MARQUEE_A} />
          <MarqueeRow items={MARQUEE_B} reverse />
        </div>
      </Reveal>

      {/* Category grid */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CATEGORIES.map((cat, i) => (
          <Reveal key={cat.label} delay={i * 0.07} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
            <div className="glass-panel rounded-2xl p-7 h-full hover:border-primary/25 transition-colors duration-500">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-[10px] text-primary/80">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display italic text-xl text-gold-gradient">{cat.label}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="text-[12px] px-3 py-1.5 rounded-full bg-white/[0.03] text-foreground/65 border border-white/[0.07] hover:border-primary/30 hover:text-primary transition-colors duration-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
