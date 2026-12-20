import Reveal from "../../common/Reveal";
import { EyeIcon, TargetIcon } from "../../../icons/index";

const GOALS = [
  {
    num: "01",
    title: "Regional Leadership",
    text: "Become the top platform for digital skills education that the job market demands across the region.",
  },
  {
    num: "02",
    title: "Expanding Tracks",
    text: "Continuously add new technical and professional fields to cover the evolving needs of every learner.",
  },
  {
    num: "03",
    title: "Building Community",
    text: "Foster an active community where learners and instructors exchange experience and mutual support.",
  },
  {
    num: "04",
    title: "Career Opportunities",
    text: "Equip learners with real-world projects and verifiable certificates that strengthen their professional profiles.",
  },
];

export default function VisionMission() {
  return (
    <section
      aria-labelledby="vision-mission-heading"
      className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 md:py-24"
    >
      {/* blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle,#0043FE22,transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl">

        {/* header */}
        <Reveal>
          <div className="text-center mx-auto max-w-2xl">
            <span className="text-xs font-extrabold text-[#0043FE] uppercase tracking-wider sm:text-sm">
              Vision · Mission · Goals
            </span>
            <h2
              id="vision-mission-heading"
              className="mt-3 text-[clamp(26px,3.6vw,42px)] font-extrabold leading-[1.3] text-[#102A56]"
            >
              A clear direction behind every decision we make
            </h2>
            <p className="mt-3 text-sm leading-[1.9] text-[#102A56]/65 sm:text-base">
              Nexora wasn't built by accident — every part of it stems from a clear vision, a defined mission, and measurable goals.
            </p>
          </div>
        </Reveal>

        {/* vision + mission cards */}
        <div className="mt-12 grid gap-7 md:grid-cols-2">

          {/* Vision */}
          <Reveal delay={80}>
            <article className="group relative h-full overflow-hidden rounded-[32px] border border-[#0043FE]/20 bg-gradient-to-br from-[#E6F0FF]/60 via-white to-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#0043FE]/45 hover:shadow-[0_22px_50px_-24px_rgba(0,67,254,0.35)] sm:p-10">
              <div
                aria-hidden
                className="absolute -top-12 -left-12 h-40 w-40 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(circle,rgba(0,67,254,0.1),transparent 70%)" }}
              />

              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <span className="grid size-13 place-items-center rounded-2xl bg-[#0043FE] text-white shadow-[0_8px_24px_-10px_rgba(0,67,254,0.6)] transition-transform duration-300 group-hover:scale-105">
                    <EyeIcon size={24} />
                  </span>
                  <span className="rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#0043FE] ring-1 ring-[#0043FE]/20">
                    Our Vision
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-[#102A56]">
                  The leading destination for digital learning
                </h3>
                <p className="mt-3 text-base leading-[1.95] text-[#102A56]/70">
                  For Nexora to be an inspiring, trusted space where every learner finds a clear, modern, and impactful educational experience — with knowledge accessible to anyone, anywhere, with no geographic or financial barriers.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {[
                    "Education without geographic limits",
                    "Skills that keep pace with technology",
                    "A community that supports every learner",
                  ].map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-[#102A56]/75">
                      <span className="size-1.5 shrink-0 rounded-full bg-[#0043FE]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          {/* Mission */}
          <Reveal delay={160}>
            <article className="group relative h-full overflow-hidden rounded-[32px] bg-[#102A56] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_52px_-20px_rgba(16,42,86,0.65)] sm:p-10">
              <div
                aria-hidden
                className="absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-25"
                style={{ background: "radial-gradient(circle,#0043FE,transparent 70%)" }}
              />
              <div
                aria-hidden
                className="absolute bottom-10 left-10 h-24 w-24 rounded-full opacity-10"
                style={{ background: "radial-gradient(circle,#60a5fa,transparent 70%)" }}
              />

              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <span className="grid size-13 place-items-center rounded-2xl bg-[#0043FE] text-white shadow-[0_8px_24px_-10px_rgba(0,67,254,0.5)] transition-transform duration-300 group-hover:scale-105">
                    <TargetIcon size={24} />
                  </span>
                  <span className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-extrabold text-[#93b4ff]">
                    Our Mission
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white">
                  Empowering learners with real, applicable skills
                </h3>
                <p className="mt-3 text-base leading-[1.95] text-white/70">
                  To provide structured, clear educational content that bridges core concepts with practical application — helping learners build their skills steadily and sustainably.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {[
                    "Content built on real-world projects",
                    "Instructors with hands-on field experience",
                    "Learn at the pace that works for you",
                  ].map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-white/65">
                      <span className="size-1.5 shrink-0 rounded-full bg-[#60a5fa]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>

        {/* long-term goals */}
        <div className="mt-16">
          <Reveal>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#0043FE]" />
              <h3 className="text-lg font-extrabold text-[#102A56]">Our Long-Term Goals</h3>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GOALS.map((g, i) => (
              <Reveal key={g.num} delay={i * 90}>
                <div className="group h-full rounded-[22px] border border-[#102A56]/10 bg-[#F4F6FA] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0043FE]/30 hover:bg-white hover:shadow-[0_14px_32px_-20px_rgba(0,67,254,0.28)]">
                  <span className="text-[42px] font-black leading-none text-[#0043FE]/12 group-hover:text-[#0043FE]/20 transition-colors duration-300 select-none">
                    {g.num}
                  </span>
                  <h4 className="mt-1 text-base font-extrabold text-[#102A56] group-hover:text-[#0043FE] transition-colors duration-300">
                    {g.title}
                  </h4>
                  <p className="mt-2 text-sm leading-[1.85] text-[#102A56]/65">{g.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
