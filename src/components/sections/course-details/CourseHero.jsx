import { useState } from "react";
import { Link } from "react-router-dom";
import { Award, ChevronRight, Home } from "lucide-react";
import { StarIcon } from "../../../icons/index";
import herodetails from "../../../assets/images/herodetails.jpeg";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

function isEmbedUrl(url = "") {
  return url.includes("youtube.com/embed/") || url.includes("player.vimeo.com/");
}

function HeroCertificateBadge({ certificate }) {
  const [logoFailed, setLogoFailed] = useState(false);

  if (!certificate?.name) return null;

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#f2d084]/35 bg-[#0b1530]/90 px-3 py-1 text-xs font-bold text-[#f2d084] backdrop-blur-sm">
      {certificate.logo && !logoFailed ? (
        <span className="grid size-4 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-0.5">
          <img
            src={certificate.logo}
            alt={`${certificate.name} logo`}
            loading="lazy"
            onError={() => setLogoFailed(true)}
            className="h-full w-full object-contain"
          />
        </span>
      ) : (
        <Award size={13} className="shrink-0 text-[#f2d084]" aria-hidden="true" />
      )}
      <span>Certificate by {certificate.name}</span>
    </span>
  );
}

export default function CourseHero({ course, activeVideo }) {
  return (
    <section className="relative isolate overflow-hidden pt-24 pb-12 text-white sm:pt-28 sm:pb-14">
      <img
        src={herodetails}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#060d1f]/95 via-[#060d1f]/75 to-[#060d1f]/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-px bg-gradient-to-r from-transparent via-[#f2d084]/70 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* شريط التنقّل العلوي (Breadcrumb) */}
        <div className="flex justify-center lg:justify-start">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[0.8125rem] font-semibold text-slate-200 shadow-[0_10px_28px_-14px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            <Link
              to="/"
              className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-slate-200 transition hover:bg-white/10 hover:text-white ${focusRing}`}
            >
              <Home size={13} strokeWidth={2.2} className="text-[#6ea0ff]" aria-hidden="true" />
              <span>Home</span>
            </Link>

            <ChevronRight size={14} className="text-slate-400" aria-hidden="true" />

            <Link
              to="/courses"
              className={`rounded-full px-2 py-0.5 text-slate-200 transition hover:bg-white/10 hover:text-white ${focusRing}`}
            >
              Courses
            </Link>

            <ChevronRight size={14} className="text-[#f2d084]/80" aria-hidden="true" />

            <span
              aria-current="page"
              className="rounded-full border border-[#f2d084]/35 bg-[#f2d084]/15 px-2.5 py-0.5 font-bold text-[#f2d084]"
            >
              {course.category}
            </span>
          </nav>
        </div>

        <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="text-center lg:col-span-7 lg:text-start">
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold lg:justify-start">
              <span className="rounded-full bg-[#0043FE] px-3 py-1 text-white">
                {course.category}
              </span>
              {course.level && (
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-slate-100">
                  {course.level}
                </span>
              )}
              <HeroCertificateBadge certificate={course.certificate} />
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {course.title}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-200 lg:mx-0">
              {course.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-200 lg:justify-start">
              <div className="flex items-center gap-1.5 font-bold text-[#f2d084]">
                <StarIcon filled size={16} />
                <span>{Number(course.rating ?? 0).toFixed(1)}</span>
                <span className="font-normal text-slate-300">
                  ({course.reviews ?? 0} reviews)
                </span>
              </div>
              {typeof course.students === "number" && (
                <span>{course.students.toLocaleString()} students</span>
              )}
              {course.duration && <span>{course.duration}</span>}
              {course.lessons && <span>{course.lessons} lessons</span>}
            </div>
          </div>

          {/* الصورة المميزة أو معاينة الفيديو (أصغر ومتوسطة من 1024 ونازل) */}
          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-2xl border border-white/15 bg-[#0b1326] shadow-2xl sm:max-w-md lg:max-w-none lg:rounded-3xl">
              <div className="relative aspect-video w-full bg-black">
                {activeVideo?.url ? (
                  isEmbedUrl(activeVideo.url) ? (
                    <iframe
                      src={activeVideo.url}
                      title={activeVideo.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      key={activeVideo.url}
                      src={activeVideo.url}
                      poster={course.thumbnail}
                      controls
                      className="h-full w-full object-cover"
                    />
                  )
                ) : course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#102A56] to-[#0043FE] text-lg font-extrabold text-white/90">
                    Nexora
                  </div>
                )}
              </div>

            
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}