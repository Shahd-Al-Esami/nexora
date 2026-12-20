import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import SectionTitle from "../../common/SectionTitle";
import { ArrowRightIcon } from "../../../icons/index";
import { CATEGORIES } from "../../../data/categories";
import { COURSES } from "../../../data/courses";
import TwinklingStarss from "../../common/TwinklingStarss";
import useScrollReveal from "../../../hooks/useScrollReveal";
// عدّلي المسار حسب مكان حفظ الصورة عندك
import planetKidImage from "../../../assets/images/planet.png";

/** الكلمات المتساقطة: كود + تسويق + تصميم */
const FALLING = [
  { text: "const skill = learn();", kind: "code" },
  { text: "Brand Identity", kind: "design" },
  { text: "def grow(self):", kind: "code" },
  { text: "Conversion Rate", kind: "marketing" },
  { text: '<div className="hero">', kind: "code" },
  { text: "Typography", kind: "design" },
  { text: "SELECT * FROM ideas;", kind: "code" },
  { text: "Call to Action", kind: "marketing" },
  { text: 'git commit -m "ship"', kind: "code" },
  { text: "Color Theory", kind: "design" },
  { text: "SEO", kind: "marketing" },
  { text: "display: grid;", kind: "code" },
  { text: "UI / UX", kind: "design" },
  { text: "Target Audience", kind: "marketing" },
  { text: 'print("Hello, World")', kind: "code" },
  { text: "A/B Testing", kind: "marketing" },
  { text: "Wireframe", kind: "design" },
  { text: "=> { return true }", kind: "code" },
];

const KIND_CLASS = {
  code: "font-mono text-[11px] text-[#9fd8f5] sm:text-xs",
  marketing:
    "rounded-full border border-[#f2d084]/50 bg-[#f2d084]/15 px-3 py-1 text-[11px] font-semibold text-[#fde6a8] sm:text-xs",
  design:
    "rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white sm:text-xs",
};

function PlanetKidVisual() {
  const stage = useRef(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;

    const items = gsap.utils.toArray("[data-fall]", el);
    const image = el.querySelector("[data-float]");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // بدون حركة: توزيع ثابت للكلمات
    if (reduced) {
      items.forEach((item, i) => {
        gsap.set(item, {
          left: `${12 + ((i * 37) % 76)}%`,
          xPercent: -50,
          y: 20 + ((i * 53) % Math.max(el.clientHeight * 0.4, 1)),
          opacity: 0.85,
        });
      });
      return;
    }

    let alive = true;

    const drop = (item) => {
      if (!alive) return;
      const duration = gsap.utils.random(5, 9);
      // بتوصل لحد راس الطفل / اللابتوب وبتختفي
      const landing = el.clientHeight * gsap.utils.random(0.46, 0.6);

      gsap.set(item, {
        left: `${gsap.utils.random(12, 88)}%`,
        xPercent: -50,
        y: -40,
        opacity: 0,
        scale: gsap.utils.random(0.85, 1.1),
        rotation: gsap.utils.random(-14, 14),
      });
      gsap.to(item, {
        y: landing,
        rotation: gsap.utils.random(-6, 6),
        duration,
        ease: "none",
      });
      gsap.to(item, { opacity: 1, duration: 0.8, ease: "power1.out" });
      gsap.to(item, {
        opacity: 0,
        scale: 0.6,
        duration: 0.9,
        delay: duration - 0.9,
        ease: "power1.in",
        onComplete: () => drop(item),
      });
    };

    const starters = items.map((item, i) =>
      gsap.delayedCall(i * 0.55, () => drop(item))
    );

    // طفو خفيف للصورة
    const float = gsap.to(image, {
      y: -10,
      duration: 3.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    return () => {
      alive = false;
      starters.forEach((call) => call.kill());
      float.kill();
      gsap.killTweensOf(items);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* هالة خفيفة خارج الإطار */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-primary/10 via-sky/60 to-[#f2d084]/15 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-3 shadow-card">
        <div
          ref={stage}
          className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#070d1f]"
        >
          <img
            data-float
            src={planetKidImage}
            alt="A child sitting on a small planet with a laptop, looking up at the stars"
            width={1152}
            height={1440}
            loading="lazy"
            className="h-full w-full scale-105 object-cover object-bottom"
          />

          {/* الكلمات المتساقطة */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            {FALLING.map(({ text, kind }) => (
              <span
                key={text}
                data-fall
                className={`absolute left-1/2 top-0 whitespace-nowrap opacity-0 will-change-transform ${KIND_CLASS[kind]}`}
              >
                {text}
              </span>
            ))}
          </div>

          {/* تدرج خفيف لإبراز الشارة السفلية */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070d1f]/85 via-[#070d1f]/25 to-transparent"
          />

          {/* <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#070d1f]/65 px-4 py-2.5 text-white backdrop-blur-md">
            <span className="text-xs font-bold tracking-wide text-[#fde6a8]">
              Guided Learning Worlds
            </span>
            <span className="text-[11px] font-medium text-slate-200">
              {CATEGORIES.length} tracks
            </span>
          </div> */}
        </div>
      </div>
    </div>
  );
}



/** نجوم بمواقع ثابتة */
const STARS = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 59 + 7) % 100,
  size: 1.5 + (i % 4) * 0.7,
  delay: ((i * 0.37) % 2.6).toFixed(2),
  duration: (1.6 + (i % 5) * 0.45).toFixed(2),
  gold: i % 6 === 0,
}));


/** نص تعريف الأصناف + صورة الطفل على الكوكب، ثم شبكة الأصناف */
export default function CategoriesSection() {
  const root = useRef(null);
  useScrollReveal(root, { y: 60, stagger: 0.15 });

  return (
    <section
      ref={root}
      className="section border-y border-line bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
  <div data-reveal className="lg:col-span-5">
    <PlanetKidVisual />
  </div>

  <div data-reveal className="space-y-5 text-center  lg:col-span-7">
    <SectionTitle
      title="Explore courses by category"
      highlight="by category"
      subtitle="Pick the path that fits your goals and start building skills that matter."
    />

    <p className="mx-auto max-w-2xl text-center leading-8 text-muted">
      Each track inside Nexora is structured around hands-on projects,
      clear fundamentals, and career-ready outcomes—so whether you are
      starting from scratch or sharpening a specialty, you always know
      your next step.
    </p>
  </div>
</div>

 <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-7">
      {CATEGORIES.map(({ name, Icon, description }) => {
        const count = COURSES.filter(
          (course) => course.category === name
        ).length;

        return (
          <div key={name} data-reveal>
            <Link
              to={`/courses?category=${encodeURIComponent(name)}`}
              className="group relative isolate flex h-full min-h-[18rem] flex-col overflow-hidden rounded-[2rem] border border-line bg-surface p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-8"
            >
              {/* سما ليلية بتتمدد ع البطاقة عند الـ hover */}
              <span
                aria-hidden="true"
                className="absolute -end-12 -top-12 -z-20 size-40 rounded-full bg-primary/10 transition-all duration-700 ease-out group-hover:scale-[7] group-hover:bg-[#070d1f]"
              />
              <span
                aria-hidden="true"
                className="card-night-sky absolute inset-0 -z-10 opacity-0 transition-opacity delay-150 duration-700 group-hover:opacity-100"
              />
              {/* النجوم المتلألئة */}
              <TwinklingStarss className="-z-10 opacity-0 transition-opacity delay-200 duration-700 group-hover:opacity-100" />

              <span className="grid size-14 place-items-center rounded-2xl bg-white text-primary shadow-card transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
                <Icon size={28} />
              </span>

              <h3 className="mt-6 text-2xl transition-colors duration-500 group-hover:text-white">
                {name}
              </h3>
              <p className="mt-3 leading-8 text-muted transition-colors duration-500 group-hover:text-white/85">
                {description}
              </p>

              <div className="mt-auto flex items-center justify-between pt-8">
                <span className="badge font-bold transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
                  {count} courses
                </span>
                <span className="grid size-11 place-items-center rounded-full bg-primary text-white transition-all duration-500 group-hover:translate-x-1 group-hover:bg-[#f2d084] group-hover:text-navy">
                  <ArrowRightIcon size={20} />
                </span>
              </div>
            </Link>
          </div>
        );
      })}
     </div>
  

      </div>
    </section>
  );
}



