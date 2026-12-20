import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Award, CheckCircle2, ShieldCheck, X } from "lucide-react";
import { ArrowRightIcon, StarIcon } from "../../../icons/index";
import Button from "../../common/Button";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

function formatPrice(price) {
  if (price === 0) return "Free";
  if (typeof price === "number" && Number.isFinite(price)) {
    return `$${price.toLocaleString("en-US")}`;
  }
  return price ? `$${price}` : "Free";
}

export default function CourseEnrollCard({ course, enrolled, onEnroll }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const certificate = course?.certificate;

  useEffect(() => {
    if (!confirmOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setConfirmOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [confirmOpen]);

  const handleEnrollClick = () => {
    if (enrolled) return;
    if (!onEnroll) return;
    setConfirmOpen(true);
  };

  const handleConfirmEnroll = () => {
    onEnroll?.();
    setConfirmOpen(false);
  };

  return (
    <aside className="min-w-0 lg:col-span-4">
      {/* إطار خارجي بخط ذهبي دوّار حول البطاقة */}
      <div className="relative mx-auto w-full max-w-[800px] overflow-hidden rounded-[1.5rem] p-[2px] shadow-[0_24px_60px_-24px_rgba(6,13,31,0.55)] sm:max-w-[420px] sm:rounded-[1.85rem] lg:sticky lg:top-24 lg:mx-0 lg:max-w-none">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[65%] animate-[spin_7s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_230deg,#f2d084_290deg,#fff3c4_320deg,#0043FE_345deg,transparent_360deg)] motion-reduce:animate-none"
        />

        {/* جسم البطاقة الداخلي */}
        <div className="relative rounded-[calc(1.5rem-2px)] bg-white p-5 sm:rounded-[calc(1.85rem-2px)] sm:p-7">
          {course?.featured && (
            <div className="flex items-center justify-center gap-2 lg:justify-start">
              <span className="rounded-full bg-[#E6F0FF] px-2.5 py-0.5 text-[11px] font-bold text-[#0043FE]">
                Featured
              </span>
            </div>
          )}

          <div className="mt-3 flex items-baseline justify-center gap-2 lg:justify-start">
            <span className="text-3xl font-extrabold tracking-tight text-[#060d1f] sm:text-4xl">
              {formatPrice(course.price)}
            </span>
            <span className="text-xs font-medium text-slate-500">
              one-time access
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-[#102A56] lg:justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-[#f2d084]">
                <StarIcon filled size={14} />
              </span>
              <span>{Number(course.rating ?? 0).toFixed(1)}</span>
              <span className="font-normal text-slate-500">
                ({course.reviews ?? 0} reviews)
              </span>
            </div>

            {certificate?.name && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#102A56]">
                <Award size={13} className="text-[#0043FE]" aria-hidden="true" />
                {certificate.name}
              </span>
            )}
          </div>

          <div className="mt-5 flex justify-center sm:mt-6">
            <Button
              to={onEnroll ? undefined : "/courses"}
              onClick={onEnroll ? handleEnrollClick : undefined}
              size="lg"
              icon={
                enrolled ? (
                  <CheckCircle2 size={16} aria-hidden="true" />
                ) : (
                  <ArrowRightIcon size={16} />
                )
              }
              className={`mx-auto w-full max-w-[220px] justify-center rounded-full ${
                enrolled
                  ? "bg-emerald-600 text-white shadow-[0_14px_30px_-12px_rgba(5,150,105,0.75)] hover:bg-emerald-700"
                  : "bg-gradient-to-r from-[#0043FE] via-[#1255ff] to-[#102A56] text-white shadow-[0_16px_34px_-12px_rgba(0,67,254,0.8)] hover:brightness-110"
              }`}
            >
              <span>{enrolled ? "Enrolled in Course" : "Enroll Now"}</span>
            </Button>
          </div>

          {enrolled && (
            <p className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-xs font-semibold text-emerald-800 lg:text-start">
              You&apos;re registered for {course.title}. Start with the preview
              lessons.
            </p>
          )}

          <dl className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs sm:mt-6 sm:space-y-3 sm:pt-5 sm:text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Duration</dt>
              <dd className="font-bold text-[#102A56]">{course.duration}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Lessons</dt>
              <dd className="font-bold text-[#102A56]">{course.lessons}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-500">Level</dt>
              <dd className="font-bold text-[#102A56]">{course.level}</dd>
            </div>
            {certificate?.name && (
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500">Certificate</dt>
                <dd className="font-bold text-[#060d1f]">{certificate.name}</dd>
              </div>
            )}
          </dl>

          <Link
            to="/courses"
            className={`mt-5 block text-center text-xs font-bold text-[#0043FE] hover:underline sm:mt-6 ${focusRing}`}
          >
            Back to all courses
          </Link>
        </div>
      </div>

      {/* Pop-up تأكيد التسجيل */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enroll-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060d1f]/75 p-4 backdrop-blur-sm"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-[1.75rem] border border-[#f2d084]/35 bg-white p-6 text-[#060d1f] shadow-[0_30px_80px_-20px_rgba(6,13,31,0.7)] sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F0FF] px-3 py-1 text-xs font-extrabold text-[#0043FE]">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>Confirm Enrollment</span>
              </div>

              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                aria-label="Close confirmation dialog"
                className={`rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-[#060d1f] ${focusRing}`}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <h2
              id="enroll-modal-title"
              className="mt-4 text-xl font-extrabold tracking-tight text-[#060d1f]"
            >
              Enroll in this course?
            </h2>

            <div className="mt-4 space-y-3 rounded-2xl border border-[#102A56]/10 bg-[#F8FAFC] p-4">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Course
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-[#102A56]">
                  {course.title}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200/80 pt-3">
                <span className="text-xs font-semibold text-slate-500">
                  Total Price
                </span>
                <span className="text-xl font-extrabold text-[#0043FE]">
                  {formatPrice(course.price)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className={`rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-[#102A56] transition hover:bg-slate-50 ${focusRing}`}
              >
                Cancel
              </button>

              <Button
                type="button"
                size="md"
                onClick={handleConfirmEnroll}
                className="rounded-full bg-gradient-to-r from-[#0043FE] via-[#1255ff] to-[#102A56] px-6 text-xs font-extrabold text-white shadow-[0_12px_28px_-10px_rgba(0,67,254,0.8)] hover:brightness-110"
              >
                Confirm Enrollment
              </Button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}