import { useState } from "react";
import { Briefcase } from "lucide-react";

const STARS = [
  { top: "10%", left: "8%", size: 2, opacity: 0.75 },
  { top: "18%", left: "24%", size: 1.5, opacity: 0.5 },
  { top: "14%", left: "58%", size: 2.5, opacity: 0.85 },
  { top: "26%", left: "82%", size: 2, opacity: 0.65 },
  { top: "42%", left: "14%", size: 1.5, opacity: 0.45 },
  { top: "52%", left: "46%", size: 2, opacity: 0.6 },
  { top: "64%", left: "73%", size: 2.5, opacity: 0.8 },
  { top: "76%", left: "28%", size: 1.5, opacity: 0.55 },
  { top: "82%", left: "88%", size: 2, opacity: 0.7 },
  { top: "88%", left: "60%", size: 1.5, opacity: 0.45 },
];

export default function CourseInstructor({ instructor }) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const data =
    typeof instructor === "string"
      ? { name: instructor, role: "", experience: "", bio: "", avatar: "" }
      : instructor;

  if (!data?.name) return null;

  const initials = data.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const showAvatar = Boolean(data.avatar) && !avatarFailed;

  return (
    <section className="relative overflow-hidden rounded-3xl border border-[#f2d084]/25 bg-[#060d1f] p-6 text-white shadow-[0_20px_50px_-24px_rgba(6,13,31,0.85)] sm:p-8">
      {/* خلفية السماء والنجوم */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,67,254,0.28),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(242,208,132,0.14),transparent_60%),linear-gradient(160deg,#060d1f_0%,#0b1736_55%,#060d1f_100%)]"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STARS.map((star, idx) => (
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

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-extrabold text-white">Instructor</h2>
          {data.experience && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f2d084]/40 bg-[#0d1c3f]/85 px-3 py-1 text-xs font-bold text-[#f2d084] backdrop-blur-sm">
              <Briefcase size={13} aria-hidden="true" />
              {data.experience}
            </span>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start">
          {showAvatar ? (
            <img
              src={data.avatar}
              alt={data.name}
              loading="lazy"
              onError={() => setAvatarFailed(true)}
              className="size-16 shrink-0 rounded-2xl border border-[#f2d084]/35 object-cover object-top shadow-[0_0_24px_-6px_rgba(242,208,132,0.45)]"
            />
          ) : (
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl border border-[#6ea0ff]/35 bg-[#0043FE]/25 text-lg font-extrabold text-[#cfe0ff]">
              {initials}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h3 className="text-base font-extrabold text-white">{data.name}</h3>

            {data.role && (
              <p className="mt-0.5 text-xs font-bold uppercase tracking-[0.08em] text-[#f2d084]">
                {data.role}
              </p>
            )}

            {data.experience && (
              <p className="mt-2 text-xs font-semibold text-slate-300">
                Experience:{" "}
                <span className="text-[#f2d084]">{data.experience}</span>
              </p>
            )}

            {data.bio && (
              <p className="mt-2.5 text-sm leading-6 text-slate-200/90">
                {data.bio}
              </p>
            )}

            {data.experienceDetails && (
              <div className="mt-3 space-y-1 rounded-2xl border border-white/15 bg-white/[0.06] p-3.5 text-xs leading-6 text-slate-200 backdrop-blur-md">
                {data.experienceDetails.split("\n").map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}