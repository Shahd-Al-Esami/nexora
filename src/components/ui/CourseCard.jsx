import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Clock3, PlayCircle, Star, Users } from "lucide-react";
import { cn } from "../../lib/utils";
import Button from "../common/Button";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

const LEVEL_BADGES = {
  beginner: {
    pill: "border-emerald-300/45 bg-emerald-950/80 text-emerald-200 shadow-[0_8px_22px_-8px_rgba(16,185,129,0.75)]",
    dot: "bg-emerald-400",
  },
  intermediate: {
    pill: "border-[#6ea0ff]/50 bg-[#070d1f]/85 text-[#cfe0ff] shadow-[0_8px_22px_-8px_rgba(0,67,254,0.85)]",
    dot: "bg-[#3b82f6]",
  },
  advanced: {
    pill: "border-[#f2d084]/60 bg-[#070d1f]/88 text-[#f2d084] shadow-[0_8px_22px_-8px_rgba(242,208,132,0.65)]",
    dot: "bg-[#f2d084]",
  },
};

function getInitials(name) {
  if (typeof name !== "string" || !name.trim()) return "NX";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function formatPrice(price) {
  if (price === 0) return "Free";
  if (typeof price === "number" && Number.isFinite(price)) {
    return `$${price.toLocaleString("en-US")}`;
  }
  return price ? `$${price}` : "Free";
}

function CertificateBadge({ certificate }) {
  const [logoFailed, setLogoFailed] = useState(false);

  if (!certificate?.name) return null;

  return (
    <div className="mt-3 inline-flex w-fit items-center gap-2 rounded-xl border border-[#102A56]/10 bg-[#F4F6FA] px-2.5 py-1.5 text-[0.7rem] text-[#102A56]">
      {certificate.logo && !logoFailed ? (
        <span className="grid size-5 shrink-0 place-items-center overflow-hidden rounded-full border border-slate-200 bg-white p-0.5">
          <img
            src={certificate.logo}
            alt={`${certificate.name} logo`}
            loading="lazy"
            onError={() => setLogoFailed(true)}
            className="h-full w-full object-contain"
          />
        </span>
      ) : (
        <Award size={13} className="shrink-0 text-[#0043FE]" aria-hidden="true" />
      )}
      <span className="text-slate-500">Certificate by</span>
      <span className="font-extrabold text-[#102A56]">{certificate.name}</span>
    </div>
  );
}

export default function CourseCard({ course }) {
  if (!course) return null;

  const instructor =
    typeof course.instructor === "string"
      ? { name: course.instructor }
      : course.instructor ?? {};

  const instructorName = instructor.name ?? "Nexora Instructor";
  const instructorRole = instructor.role ?? "";
  const instructorAvatar = instructor.avatar ?? "";

  const to = `/courses/${encodeURIComponent(course.id)}`;
  const ratingValue = Number(course.rating);
  const hasRating = Number.isFinite(ratingValue) && ratingValue > 0;

  const levelKey = (course.level ?? "").toLowerCase();
  const levelStyle = LEVEL_BADGES[levelKey] ?? LEVEL_BADGES.advanced;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-[#102A56]/12 bg-white shadow-[0_16px_40px_-30px_rgba(16,42,86,0.5)] transition duration-500 hover:-translate-y-1.5 hover:border-[#0043FE]/35 hover:shadow-[0_34px_64px_-30px_rgba(0,67,254,0.45)]">
      <Link
        to={to}
        className={cn(
          "relative block aspect-[16/10] w-full overflow-hidden bg-[#102A56]",
          FOCUS,
        )}
      >
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title || "Course thumbnail"}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#102A56] via-[#0043FE] to-[#070d1f] text-sm font-bold text-white/85">
            Nexora
          </div>
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070d1f]/85 via-[#102A56]/15 to-transparent"
        />

        {/* شارة المستوى فقط بشكل بارز ومميّز */}
        {course.level ? (
          <div className="absolute right-4 top-4">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] backdrop-blur-md transition duration-300 group-hover:scale-105",
                levelStyle.pill,
              )}
            >
              <span
                aria-hidden="true"
                className={cn("h-2 w-2 rounded-full", levelStyle.dot)}
              />
              {course.level}
            </span>
          </div>
        ) : null}

        <div className="absolute inset-x-4 bottom-3.5 flex items-center gap-2 text-[0.72rem] font-medium text-white/90">
          {course.duration ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={12} strokeWidth={2.2} aria-hidden="true" />
              {course.duration}
            </span>
          ) : null}
          {course.duration && course.lessons ? (
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/50" />
          ) : null}
          {course.lessons ? (
            <span className="inline-flex items-center gap-1.5">
              <PlayCircle size={12} strokeWidth={2.2} aria-hidden="true" />
              {course.lessons} lessons
            </span>
          ) : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[0.72rem]">
          {hasRating ? (
            <span className="inline-flex items-center gap-1.5 font-bold text-[#102A56]">
              <Star
                size={13}
                className="fill-[#f2d084] text-[#f2d084]"
                aria-hidden="true"
              />
              {ratingValue.toFixed(1)}
              {typeof course.reviews === "number" ? (
                <span className="font-medium text-slate-500">({course.reviews})</span>
              ) : null}
            </span>
          ) : (
            <span className="font-medium text-slate-500">New</span>
          )}

          {typeof course.students === "number" ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
              <Users size={13} strokeWidth={2.2} aria-hidden="true" />
              {course.students.toLocaleString("en-US")} learners
            </span>
          ) : null}
        </div>

        <h3 className="mt-2.5 text-[1.06rem] font-extrabold leading-snug tracking-[-0.01em] text-[#102A56] transition-colors duration-300 group-hover:text-[#0043FE]">
          <Link to={to} className={cn("rounded-sm", FOCUS)}>
            {course.title}
          </Link>
        </h3>

        {course.shortDescription ? (
          <p className="mt-2 line-clamp-2 text-[0.88rem] leading-relaxed text-slate-600">
            {course.shortDescription}
          </p>
        ) : null}

        <CertificateBadge certificate={course.certificate} />

        <div className="mt-4 flex items-center gap-2.5">
          {instructorAvatar ? (
            <img
              src={instructorAvatar}
              alt={instructorName}
              loading="lazy"
              className="h-8 w-8 shrink-0 rounded-full border border-[#102A56]/15 object-cover"
            />
          ) : (
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E6F0FF] text-[0.66rem] font-extrabold text-[#0043FE]">
              {getInitials(instructorName)}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-[0.78rem] font-bold leading-tight text-[#102A56]">
              {instructorName}
            </p>
            {instructorRole ? (
              <p className="truncate text-[0.7rem] leading-tight text-slate-500">
                {instructorRole}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-[#102A56]/10 pt-4">
          <div>
            <span className="block text-[0.62rem] font-bold uppercase tracking-[0.18em] text-slate-500">
              Price
            </span>
            <span className="text-xl font-extrabold tracking-[-0.02em] text-[#102A56]">
              {formatPrice(course.price)}
            </span>
          </div>

          <Button
            as={Link}
            to={to}
            variant="primary"
            size="sm"
            className="nexora-border-spin group/btn relative overflow-hidden  px-4 py-2.5 text-[0.72rem] font-bold"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-24 transition-all duration-700 ease-out group-hover/btn:left-[140%]"
            />
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>Details</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 rtl:-scale-x-100 group-hover/btn:translate-x-0.5 rtl:group-hover/btn:-translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Button>
        </div>
      </div>
    </article>
  );
}