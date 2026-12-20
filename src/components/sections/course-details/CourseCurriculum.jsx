import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

const PANEL_STARS = [
  { top: "14%", left: "10%", size: 2, opacity: 0.75 },
  { top: "28%", left: "34%", size: 1.5, opacity: 0.5 },
  { top: "18%", left: "72%", size: 2, opacity: 0.8 },
  { top: "58%", left: "18%", size: 1.5, opacity: 0.55 },
  { top: "68%", left: "54%", size: 2, opacity: 0.7 },
  { top: "82%", left: "86%", size: 1.5, opacity: 0.6 },
];

function normalizeModules(curriculum = [], videos = []) {
  return curriculum.map((item, index) => {
    if (typeof item === "object" && item !== null && Array.isArray(item.lessons)) {
      return {
        id: item.id ?? `mod-${index}`,
        title: item.title ?? `Module ${index + 1}`,
        lessons: item.lessons.map((lesson, lIdx) => ({
          id: lesson.id ?? `${index}-${lIdx}`,
          title: lesson.title,
          summary: lesson.summary ?? "",
          duration: lesson.duration ?? "12 min",
          videoId: lesson.videoId ?? null,
        })),
      };
    }

    const topic = String(item);
    const fallbackCount = 2 + ((index * 2) % 3);
    return {
      id: `mod-${index}`,
      title: topic,
      lessons: Array.from({ length: fallbackCount }, (_, lIdx) => ({
        id: `${index}-${lIdx}`,
        title: `${topic} — Lesson ${lIdx + 1}`,
        summary: `Practical coverage of ${topic.toLowerCase()} with checkpoints.`,
        duration: `${10 + ((index + lIdx) * 3) % 14} min`,
        videoId: lIdx === 0 ? videos[index % videos.length]?.id ?? null : null,
      })),
    };
  });
}

function CosmicBackdrop({ compact = false }) {
  const stars = compact ? PANEL_STARS.slice(0, 4) : PANEL_STARS;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,67,254,0.28),transparent_58%),radial-gradient(ellipse_at_bottom_left,rgba(242,208,132,0.14),transparent_62%),linear-gradient(160deg,#060d1f_0%,#0b1736_58%,#060d1f_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#fff6d6]"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              boxShadow: "0 0 8px rgba(242, 208, 132, 0.75)",
            }}
          />
        ))}
      </div>
    </>
  );
}

export default function CourseCurriculum({
  curriculum = [],
  videos = [],
  activeVideoId,
}) {
  const [openIndex, setOpenIndex] = useState(-1);

  const modules = useMemo(
    () => normalizeModules(curriculum, videos),
    [curriculum, videos]
  );

  const totalLessons = useMemo(
    () => modules.reduce((sum, mod) => sum + mod.lessons.length, 0),
    [modules]
  );

  const toggleModule = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="rounded-3xl border border-[#102A56]/10 bg-white p-6 shadow-[0_14px_34px_-26px_rgba(16,42,86,0.35)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-extrabold text-[#102A56]">Curriculum</h2>
        {modules.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#F4F6FA] px-3 py-1 text-xs font-bold text-[#102A56]">
              {modules.length} Modules
            </span>
            <span className="rounded-full bg-[#E6F0FF] px-3 py-1 text-xs font-bold text-[#0043FE]">
              {totalLessons} Lessons
            </span>
          </div>
        )}
      </div>

      {modules.length > 0 && (
        <div className="mt-5 space-y-3">
          {modules.map((mod, index) => {
            const isOpen = openIndex === index;
            const panelId = `curriculum-panel-${mod.id}`;

            return (
              <div
                key={mod.id}
                className={`relative overflow-hidden rounded-2xl border text-white shadow-[0_14px_36px_-22px_rgba(6,13,31,0.85)] transition-colors duration-300 ${
                  isOpen
                    ? "border-[#f2d084]/50"
                    : "border-[#f2d084]/22 hover:border-[#f2d084]/40"
                }`}
              >
                <CosmicBackdrop compact />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleModule(index)}
                  className={`relative z-10 flex w-full items-center justify-between gap-4 px-4 py-4 text-start transition-colors duration-200 hover:bg-white/[0.04] ${focusRing}`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-full border text-xs font-extrabold transition-colors duration-300 ${
                        isOpen
                          ? "border-[#f2d084] bg-[#f2d084] text-[#060d1f]"
                          : "border-[#6ea0ff]/40 bg-[#0043FE]/25 text-[#cfe0ff]"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-white">
                        {mod.title}
                      </p>
                      <p className="text-[11px] font-medium text-slate-300">
                        {mod.lessons.length} lessons
                      </p>
                    </div>
                  </div>

                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? "rotate-180 text-[#f2d084]" : "text-slate-300"
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={panelId}
                  className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-white/15 bg-[#060d1f]/65 px-4 py-3.5 backdrop-blur-sm">
                      <ul className="space-y-2.5">
                        {mod.lessons.map((lesson, lessonIdx) => {
                          const isActiveVideo =
                            lesson.videoId && activeVideoId === lesson.videoId;

                          return (
                            <li
                              key={lesson.id}
                              className={`rounded-xl border p-3.5 transition-colors duration-200 ${
                                isActiveVideo
                                  ? "border-[#f2d084]/70 bg-[#0043FE]/25"
                                  : "border-white/12 bg-white/[0.06]"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-[11px] font-extrabold text-[#f2d084]">
                                      Lesson {index + 1}.{lessonIdx + 1}
                                    </span>
                                    <h3 className="text-sm font-bold text-white">
                                      {lesson.title}
                                    </h3>
                                  </div>
                                  {lesson.summary && (
                                    <p className="mt-1 text-xs leading-relaxed text-slate-200/90">
                                      {lesson.summary}
                                    </p>
                                  )}
                                </div>

                                {lesson.duration && (
                                  <span className="shrink-0 text-[11px] font-semibold text-slate-300">
                                    {lesson.duration}
                                  </span>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}