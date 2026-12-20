import { useMemo, useRef } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { COURSES } from "../../../data/courses";

function getUniqueInstructors(courses) {
  const map = new Map();

  courses.forEach((course) => {
    const inst = course?.instructor;
    if (!inst || typeof inst === "string" || !inst.name) return;

    if (!map.has(inst.name)) {
      map.set(inst.name, {
        ...inst,
        track: course.category || "Nexora",
      });
    }
  });

  return Array.from(map.values());
}

export default function InstructorsCarousel() {
  const trackRef = useRef(null);

  const instructors = useMemo(() => getUniqueInstructors(COURSES), []);

  const handleScroll = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 300;
    const gap = 24;
    el.scrollBy({
      left: direction === "next" ? cardWidth + gap : -(cardWidth + gap),
      behavior: "smooth",
    });
  };

  if (instructors.length === 0) return null;

  return (
    <section
      aria-labelledby="instructors-heading"
      className="relative overflow-hidden bg-[#060d1f] py-20 text-white sm:py-24"
    >
      {/* لمسة إضاءة خافتة بالخلفية */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#0043FE]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#f2d084]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* العنوان + أزرار التحكم */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f2d084]/35 bg-white/10 px-3.5 py-1 text-xs font-bold text-[#f2d084] backdrop-blur-sm">
              <Sparkles size={13} aria-hidden="true" />
              Meet Our Mentors
            </span>
            <h2
              id="instructors-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Learn from Industry Practitioners
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Engineers, designers, and growth leads bringing real-world production
              experience straight into every cohort.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleScroll("prev")}
              aria-label="Previous instructors"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#f2d084]/60 hover:bg-white/15 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d084]"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("next")}
              aria-label="Next instructors"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#f2d084]/60 hover:bg-white/15 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d084]"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* شريط الكاروسيل */}
        <div
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {instructors.map((inst) => (
            <article
              key={inst.name}
              className="group relative w-[82%] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 bg-[#0b1633] shadow-[0_20px_50px_-25px_rgba(0,0,0,0.6)] transition duration-500 hover:-translate-y-1.5 hover:border-[#f2d084]/45 sm:w-[46%] lg:w-[calc(25%-18px)]"
            >
              {/* الصورة مع تأثير التكبير عند الـ Hover */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#102A56]">
                <img
                  src={inst.avatar}
                  alt={inst.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition duration-500 ease-out group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060d1f] via-[#060d1f]/25 to-transparent"
                />

                {/* شارة التخصص */}
                <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-[#060d1f]/75 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#f2d084] backdrop-blur-md">
                  {inst.track}
                </span>

                {/* الاسم والمنصب فوق التدرج */}
                <div className="absolute inset-x-4 bottom-4">
                  <h3 className="text-lg font-extrabold leading-tight text-white transition-colors duration-300 group-hover:text-[#f2d084]">
                    {inst.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-300">
                    {inst.role}
                  </p>
                </div>
              </div>

              {/* نبذة قصيرة والخبرة */}
              <div className="p-4">
                {inst.experience ? (
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[#6ea0ff]">
                    {inst.experience}
                  </p>
                ) : null}
                {inst.bio ? (
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                    {inst.bio}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}