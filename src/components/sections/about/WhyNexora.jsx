import Reveal from "../../common/Reveal";
import {
  PlayCircleIcon,
  UserIcon,
  ClockIcon,
  AwardIcon,
  UsersIcon,
  BarChartIcon,
} from "../../../icons/index";

const FEATURES = [
  {
    Icon: PlayCircleIcon,
    title: "High-Quality Courses",
    text: "Clear, up-to-date video content designed to take you from beginner to mastery step-by-step through real projects.",
    accent: "#0043FE",
  },
  {
    Icon: UserIcon,
    title: "Expert Instructors",
    text: "Courses taught by specialists who work in their fields every day and pass their hands-on experience directly to you.",
    accent: "#1d4ed8",
  },
  {
    Icon: ClockIcon,
    title: "Learn on Your Schedule",
    text: "Study whenever and wherever works for you — on desktop or mobile, at your own pace.",
    accent: "#1e40af",
  },
  {
    Icon: AwardIcon,
    title: "Verified Certificates",
    text: "Earn a completion certificate upon finishing a course, boosting your résumé and supporting your career growth.",
    accent: "#0043FE",
  },
  {
    Icon: UsersIcon,
    title: "Supportive Community",
    text: "Connect with fellow learners and instructors, share questions and insights, and build a real knowledge network.",
    accent: "#1d4ed8",
  },
  {
    Icon: BarChartIcon,
    title: "Clear Learning Paths",
    text: "A structured curriculum from fundamentals to advanced, with clear categories that make choosing the right course easy.",
    accent: "#102A56",
  },
];

const IMG_GRID = [
  {
    src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80&auto=format&fit=crop",
    alt: "Developer writing code",
    className: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&q=80&auto=format&fit=crop",
    alt: "Learner on mobile",
    className: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80&auto=format&fit=crop",
    alt: "Team working together",
    className: "col-span-1 row-span-1",
  },
];

export default function WhyNexora() {
  return (
    <section
      aria-labelledby="why-nexora-heading"
      className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 md:py-24"
    >
      {/* blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle,#0043FE,transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl">

        {/* header */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold text-[#0043FE] uppercase tracking-wider sm:text-sm">
              Why Nexora?
            </span>
            <h2
              id="why-nexora-heading"
              className="mt-3 text-[clamp(26px,3.6vw,42px)] font-extrabold leading-[1.3] text-[#102A56]"
            >
              The value we bring to every learner
            </h2>
            <p className="mt-3 text-sm leading-[1.9] text-[#102A56]/65 sm:text-base">
              Every detail of the platform was designed to make learning smoother, more impactful, and more productive.
            </p>
          </div>
        </Reveal>

        {/* feature cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 75}>
              <div className="group relative h-full overflow-hidden rounded-[24px] border border-[#102A56]/10 bg-[#F4F6FA]/60 p-6 transition-all duration-300 hover:border-[#0043FE]/25 hover:bg-white hover:shadow-[0_16px_36px_-22px_rgba(0,67,254,0.3)] hover:-translate-y-1">
                {/* hover glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 rounded-[24px]"
                  style={{ background: `radial-gradient(circle at 20% 20%,${f.accent}10,transparent 65%)` }}
                />

                <div className="relative flex items-start gap-4">
                  <span
                    className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-md"
                    style={{ background: `${f.accent}18`, color: f.accent }}
                  >
                    <f.Icon size={20} />
                  </span>

                  <div>
                    <h3 className="text-base font-extrabold text-[#102A56] group-hover:text-[#0043FE] transition-colors duration-300">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.85] text-[#102A56]/65">{f.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* image grid + stats */}
        <div className="mt-20 grid items-center gap-12 lg:grid-cols-2">

          {/* image grid */}
          <Reveal>
            <div className="grid grid-cols-3 grid-rows-2 gap-3">
              {IMG_GRID.map((img) => (
                <div
                  key={img.alt}
                  className={`${img.className} overflow-hidden rounded-[20px] shadow-[0_8px_24px_-16px_rgba(16,42,86,0.3)]`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    style={{ minHeight: 130 }}
                  />
                </div>
              ))}
            </div>
          </Reveal>

          {/* stats */}
          <Reveal delay={120}>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0043FE]/20 bg-[#E6F0FF] px-4 py-1.5 text-xs font-bold text-[#0043FE]">
                Numbers that speak for themselves
              </span>

              <h3 className="mt-5 text-2xl font-extrabold leading-[1.4] text-[#102A56] sm:text-3xl">
                A platform that grows with every new learner
              </h3>
              <p className="mt-3 text-sm leading-[1.95] text-[#102A56]/65 sm:text-base">
                We don't measure success by the number of courses — we measure it by the learners who built new skills and landed better opportunities.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { v: "50+",  l: "Training Courses",  color: "#0043FE" },
                  { v: "10K+", l: "Enrolled Learners",  color: "#1d4ed8" },
                  { v: "25+",  l: "Expert Instructors", color: "#1e40af" },
                  { v: "4.8",  l: "Average Rating",     color: "#102A56" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="rounded-2xl border border-[#102A56]/8 bg-[#F4F6FA] p-4 transition-all duration-300 hover:border-[#0043FE]/25 hover:bg-white"
                  >
                    <p className="text-3xl font-black" style={{ color: s.color }}>{s.v}</p>
                    <p className="mt-0.5 text-xs font-medium text-[#102A56]/60">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
