import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { portfolioData } from "@/lib/data/portfolio";

export function AboutSection() {
  const { aboutDetails } = portfolioData;

  return (
    <Section id="about" className="overflow-hidden">
      <div className="mx-auto max-w-4xl">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Big Bold Handwritten Title + Zoomed Polaroid */}
          <div className="lg:col-span-5">
            <h2 className="text-center font-handwritten text-4xl font-bold tracking-wide text-foreground sm:text-5xl lg:text-left lg:text-6xl">
              ABOUT ME:
            </h2>

            <div className="relative mx-auto mt-8 w-full max-w-[260px] pt-3 lg:mx-0">
              {/* Subtle grid paper backing */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 top-0 bottom-3 -rotate-2 rounded-sm border border-border/80 bg-[#ebeae2] opacity-80"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(17,19,18,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,18,0.05) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              />

              {/* Polaroid Frame */}
              <div className="relative z-10 w-full rotate-1 rounded-sm border border-border/80 bg-surface p-3 pb-10 shadow-[0_14px_34px_rgba(17,19,18,0.1)] transition-transform duration-300 hover:rotate-0">
                {/* Masking Tape */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3.5 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-2 bg-[#e8e4d8]/85 shadow-xs backdrop-blur-[1px]"
                />

                <div className="relative aspect-[3/4] w-full overflow-hidden bg-background">
                  <Image
                    src="/images/anjali-about.jpg"
                    alt={portfolioData.name}
                    fill
                    sizes="260px"
                    className="scale-[1.85] object-cover object-[50%_58%] contrast-[1.06] saturate-[0.88] sepia-[0.08] brightness-[1.02] transition-transform duration-500 hover:scale-[1.9]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Larger Brief Intro + Minimal Details */}
          <div className="space-y-8 text-center lg:col-span-7 lg:pt-16 lg:text-left">
            <p className="font-handwritten text-2xl leading-relaxed text-foreground/90 sm:text-3xl sm:leading-relaxed">
              {aboutDetails.bio}
            </p>

            <div className="grid gap-6 border-t border-border/70 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-handwritten text-3xl font-bold text-foreground">
                  Focus &amp; Skills
                </h3>
                <ul className="mt-2 space-y-1 font-handwritten text-2xl text-muted">
                  {aboutDetails.technicalSkills.map((skill) => (
                    <li key={skill}>• {skill}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-handwritten text-3xl font-bold text-foreground">
                  Background
                </h3>
                <p className="mt-2 font-handwritten text-2xl text-muted">
                  {aboutDetails.education}
                </p>
                <p className="mt-1 font-handwritten text-2xl text-muted">
                  {aboutDetails.languages.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
