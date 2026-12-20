import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../../../lib/gsap";

const CERTIFICATES = [
  {
    id: "ms-cert",
    title: "Azure & Developer Cert",
    issuer: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  },
  {
    id: "coursera-cert",
    title: "Specializations & Certs",
    issuer: "Coursera",
    logo: "https://images.ctfassets.net/00atxywtfxvd/2QeS5ysKMhZ3ZjiU2rGRJA/e15df94b265053ce8ded4f5e630241c8/cropped-android-chrome-512x512-1.png",
  },
  {
    id: "gcp-cert",
    title: "Cloud Architect Cert",
    issuer: "Google Cloud",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/14/Google_Cloud_icon_%282026%29.svg",
  },
  {
    id: "aws-cert",
    title: "Solutions Architect",
    issuer: "AWS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
  },
  {
    id: "meta-cert",
    title: "Front-End Developer Cert",
    issuer: "Meta",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.png",
  },
  {
    id: "ibm-cert",
    title: "Data & AI Professional",
    issuer: "IBM",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  },
];

// نكرر المجموعة داخل كل نصف لضمان أن عرض النصف يتجاوز الشاشات العريضة دائماً
const REPEAT_PER_HALF = 3;
const HALF_CERTIFICATES = Array.from({ length: REPEAT_PER_HALF }, (_, r) =>
  CERTIFICATES.map((cert) => ({ ...cert, key: `${r}-${cert.id}` }))
).flat();

const PROMO_ITEMS = [
  { id: "certs", label: "Certified Certificates", icon: "cert" },
  { id: "courses", label: "High-Quality Courses", icon: "quality" },
  { id: "flex", label: "Flexible Learning", icon: "flex" },
  { id: "community", label: "Supportive Community", icon: "community" },
];

function CertificateBrandLogo({ issuer, logo }) {
  const [failed, setFailed] = useState(false);

  if (failed || !logo) {
    return (
      <span className="grid size-7 shrink-0 place-items-center rounded-full border border-[#f2d084]/40 bg-white/10 text-[10px] font-extrabold text-[#f2d084] sm:size-8 sm:text-xs">
        {issuer.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <span className="grid size-7 shrink-0 place-items-center overflow-hidden rounded-full border border-white/20 bg-white p-1 sm:size-8 sm:p-1.5">
      <img
        src={logo}
        alt={`${issuer} logo`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </span>
  );
}

function PromoIcon({ type }) {
  const cls = "size-4 shrink-0 text-[#f2d084]";
  switch (type) {
    case "cert":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="5" />
          <path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12" />
        </svg>
      );
    case "quality":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case "flex":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15.5 14" />
        </svg>
      );
    case "community":
    default:
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
  }
}

export default function MarqueeStrip() {
  const root = useRef(null);
  const certsTrack = useRef(null);
  const halfRef = useRef(null);
  const shimmerRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const track = certsTrack.current;
      const half = halfRef.current;
      if (!track || !half) return;

      let certsTween;
      let rafId = 0;

      const buildTween = () => {
        certsTween?.kill();
        const halfWidth = half.getBoundingClientRect().width;
        if (!halfWidth) return;

        certsTween = gsap.fromTo(
          track,
          { x: -halfWidth },
          {
            x: 0,
            duration: Math.max(24, halfWidth / 45),
            ease: "none",
            repeat: -1,
          }
        );
      };

      buildTween();

      const shimmerTween = shimmerRef.current
        ? gsap
            .timeline({ repeat: -1, repeatDelay: 2.5 })
            .fromTo(
              shimmerRef.current,
              { xPercent: -180, opacity: 0 },
              { xPercent: 40, opacity: 0.85, duration: 1.1, ease: "sine.in" }
            )
            .to(shimmerRef.current, {
              xPercent: 280,
              opacity: 0,
              duration: 1.2,
              ease: "sine.out",
            })
        : null;

      const resizeObserver = new ResizeObserver(() => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(buildTween);
      });
      resizeObserver.observe(half);

      const el = root.current;
      const slowDown = () => {
        if (!certsTween) return;
        gsap.to(certsTween, {
          timeScale: 0.2,
          duration: 0.4,
          ease: "power2.out",
        });
      };
      const speedUp = () => {
        if (!certsTween) return;
        gsap.to(certsTween, {
          timeScale: 1,
          duration: 0.4,
          ease: "power2.out",
        });
      };

      el?.addEventListener("pointerenter", slowDown);
      el?.addEventListener("pointerleave", speedUp);

      return () => {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        el?.removeEventListener("pointerenter", slowDown);
        el?.removeEventListener("pointerleave", speedUp);
        certsTween?.kill();
        shimmerTween?.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="flex w-full flex-col gap-2 overflow-x-clip py-4 sm:py-6">
      {/* الشريط الأول: شبكة متجاوبة على الموبايل وصف موحد على الديسكتوب */}
   {/* الشريط الأول: سطرين تحت 700px بدون التفاف نص، وصف واحد متمركز من 700px وطالع */}
      <div className="w-full border-y border-[#f2d084]/25 bg-[#102A56]/95">
        <div className="mx-auto grid max-w-7xl grid-cols-2 justify-items-center gap-x-4 gap-y-2.5 px-3 py-3 text-xs font-semibold text-slate-200 min-[700px]:flex min-[700px]:flex-nowrap min-[700px]:items-center min-[700px]:justify-center min-[700px]:gap-x-5 min-[700px]:text-sm lg:justify-between lg:gap-4 lg:px-8">
          {PROMO_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center justify-center lg:flex-1"
            >
              <div className="flex items-center gap-2 whitespace-nowrap sm:gap-2.5">
                <PromoIcon type={item.icon} />
                <span>{item.label}</span>
              </div>
              {idx < PROMO_ITEMS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="ml-auto hidden size-1.5 shrink-0 rotate-45 bg-[#f2d084]/55 lg:inline-block"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* الشريط الثاني: شريط الشهادات المتحرك */}
      <div
        dir="ltr"
        aria-hidden="true"
        className="relative w-full overflow-hidden border-y border-[#f2d084]/35 bg-gradient-to-r from-[#070d1f] via-[#102A56] to-[#070d1f] py-3 shadow-[0_14px_40px_-14px_rgba(217,171,90,0.28)] sm:py-4"
      >
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f2d084]/85 to-transparent" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f2d084]/35 to-transparent" />

        {/* شعاع اللمعة الذهبية */}
        <div
          ref={shimmerRef}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#fde6a8]/45 to-transparent blur-sm will-change-transform sm:blur-md"
        />

        <div
          ref={certsTrack}
          className="relative z-0 flex w-max items-center will-change-transform"
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              ref={copy === 0 ? halfRef : null}
              className="flex shrink-0 items-center"
            >
              {HALF_CERTIFICATES.map((cert, idx) => (
                <div key={`${copy}-${cert.key}`} className="flex shrink-0 items-center">
                  <span className="inline-flex h-10 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.06] px-3.5 transition-colors duration-300 hover:border-[#f2d084]/60 hover:bg-white/10 sm:h-12 sm:gap-3 sm:px-5">
                    <CertificateBrandLogo issuer={cert.issuer} logo={cert.logo} />
                    <span className="flex flex-col leading-tight">
                      <span className="text-[11px] font-bold text-white sm:text-sm">
                        {cert.title}
                      </span>
                      <span className="text-[9px] font-medium text-sky-200/80 sm:text-[11px]">
                        {cert.issuer}
                      </span>
                    </span>
                  </span>
                  <span
                    className={`mx-2.5 size-1.5 shrink-0 rotate-45 sm:mx-5 sm:size-2 ${
                      idx % 3 === 0 ? "bg-[#f2d084]/85" : "bg-[#0043FE]/70"
                    }`}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}