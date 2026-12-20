import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDownIcon, MailIcon, GraduationCapIcon } from "../../icons/index";
import TwinklingStarss from "../common/TwinklingStarss";
import Button from "../common/Button";
import logo from "../../assets/logos/Nexora.svg";

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

// Category names must match those used in courses.js
const CATEGORIES = ["Programming", "Design", "Marketing"];

function AccordionSection({ title, id, isOpen, onToggle, children }) {
  return (
    <div className="border-b border-white/10 md:border-b-0">
      {/* زر الأورديون يظهر على الموبايل فقط */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
        className="flex w-full cursor-pointer items-center justify-between py-3 text-left text-sm font-bold text-surface md:hidden"
      >
        <span className="flex items-center gap-2 before:h-[2px] before:w-[14px] before:bg-[#f2d084] before:content-['']">
          {title}
        </span>
        <ChevronDownIcon
          size={16}
          className={`text-white/75 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* العنوان الثابت يظهر على الديسكتوب فقط */}
      <h3 className="mb-3.5 hidden items-center gap-2 text-sm font-bold text-surface md:flex before:h-[2px] before:w-[16px] before:bg-[#f2d084] before:content-['']">
        {title}
      </h3>

      {/* المحتوى: قابل للطي على الموبايل ومفتوح دائماً على الديسكتوب */}
      <div
        id={id}
        className={`grid transition-all duration-300 md:grid-rows-[1fr] md:opacity-100 ${
          isOpen ? "grid-rows-[1fr] pb-3.5 opacity-100" : "grid-rows-[0fr] opacity-0 md:pb-0"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  };

  return (
    <footer
      dir="ltr"
      className="mt-10 px-3 pb-3 font-sans sm:mt-14 sm:px-5 sm:pb-5"
    >
      <div className="nx-footer-shell relative isolate mx-auto max-w-[1200px] overflow-hidden rounded-[24px] border border-[#f2d084]/25 bg-gradient-to-r from-[#070d1f] via-[#102A56] to-[#070d1f] text-white shadow-[0_24px_70px_-24px_rgba(7,13,31,0.85)] sm:rounded-[30px]">
        {/* خطوط إضاءة علوية وسفلية مطابقة لـ CtaSection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f2d084]/85 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#0043FE]/70 to-transparent"
        />

        {/* النجوم والهالات والكوكب السفلي */}
        <TwinklingStarss className="-z-10 opacity-80" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -end-20 -top-24 -z-10 size-80 rounded-full bg-[#f2d084]/20 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -start-24 bottom-0 -z-10 size-80 rounded-full bg-[#0043FE]/35 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="shooting-star pointer-events-none absolute top-[18%] left-[14%] -z-10 opacity-75"
        />
        <div
          aria-hidden="true"
          className="bg-planet-horizon pointer-events-none absolute -bottom-[30rem] left-1/2 -z-10 size-[44rem] -translate-x-1/2 rounded-full opacity-55"
        />

        <div className="relative z-10 px-5 pt-5 pb-4 sm:px-7 sm:pt-6 sm:pb-4 md:px-10 md:pt-8 md:pb-5">
          {/* الجزء العلوي */}
          <div className="grid grid-cols-1 items-center gap-4 border-b border-white/15 pb-5 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="mb-1.5 inline-flex items-center gap-2 text-xs text-[#fde6a8]/90">
                <span
                  className="nx-footer-dot h-[6px] w-[6px] rounded-full bg-[#f2d084] motion-reduce:transition-none"
                  aria-hidden="true"
                />
                Your next step starts here
              </p>
              <h2 className="m-0 text-[clamp(22px,2.8vw,34px)] leading-[1.2] font-extrabold tracking-[-0.03em]">
                <span className="bg-gradient-to-r from-[#fde6a8] via-[#f2d084] to-[#d9ab5a] bg-clip-text text-transparent">
                  New skills... Horizons without limits.
                </span>
              </h2>
            </div>

            
          </div>

          {/* المحتوى الأوسط مع أكورديون على الموبايل */}
          <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:py-7">
            <div className="pb-2 md:pb-0">
              <Link
                to="/"
                aria-label="Nexora - Home"
                className="inline-flex rounded-xl bg-white px-3.5 py-2 no-underline focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-[#f2d084]"
              >
                <img src={logo} alt="Nexora" className="block h-[36px] w-auto max-w-full" />
              </Link>

              <p className="my-3.5 max-w-[380px] text-[13px] leading-[1.7] text-slate-200/85">
                Nexora is a modern learning platform that helps you master programming, design, and marketing through high-quality courses and experienced instructors.
              </p>

              <a
                href="mailto:info@nexora.com"
                className="inline-flex items-center gap-2 rounded-full border border-[#f2d084]/30 bg-white/[0.06] px-3 py-1.5 text-xs text-white no-underline transition duration-200 hover:border-[#f2d084] hover:bg-[#f2d084] hover:text-[#102A56] focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-[#f2d084] motion-reduce:transition-none"
              >
                <MailIcon size={15} />
                <span dir="ltr">info@nexora.com</span>
              </a>
            </div>

            <nav aria-label="Useful links">
              <AccordionSection
                title="Useful Links"
                id="footer-useful-links"
                isOpen={openSection === "links"}
                onToggle={() => toggleSection("links")}
              >
                <ul className="m-0 grid list-none gap-2.5 p-0">
                  {QUICK_LINKS.map(({ to, label }) => (
                    <li key={to}>
                      <Link
                        to={to}
                        className="inline-flex items-center gap-2 rounded text-[13px] text-slate-200/85 no-underline transition duration-200 hover:translate-x-1 hover:text-[#fde6a8] focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-[#f2d084] motion-reduce:transition-none before:h-[4px] before:w-[4px] before:rounded-full before:border before:border-[#f2d084]/70 before:content-['']"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionSection>
            </nav>

            <nav aria-label="Course categories">
              <AccordionSection
                title="Course Categories"
                id="footer-categories"
                isOpen={openSection === "categories"}
                onToggle={() => toggleSection("categories")}
              >
                <ul className="m-0 grid list-none gap-2.5 p-0">
                  {CATEGORIES.map((category) => (
                    <li key={category}>
                      <Link
                        to={`/courses?category=${encodeURIComponent(category)}`}
                        className="hover:nx-footer-category-hover inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[13px] text-slate-200/90 no-underline transition duration-200 hover:translate-x-1 hover:border-[#f2d084]/50 hover:text-[#fde6a8] focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-[#f2d084] motion-reduce:transition-none before:h-[4px] before:w-[4px] before:rounded-full before:border before:border-[#f2d084]/70 before:content-['']"
                      >
                        {category} Courses
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionSection>
            </nav>
          </div>

          {/* الشريط السفلي */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-slate-200/80 md:flex-nowrap">
            <p className="m-0 w-full sm:w-auto">© {year} Nexora. All rights reserved.</p>

            <p className="m-0 inline-flex items-center gap-1.5">
              <GraduationCapIcon size={16} className="text-[#f2d084]" />
              Learn Beyond Limits
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group ms-auto inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-transparent p-0 font-inherit text-white focus-visible:outline-3 focus-visible:outline-offset-[4px] focus-visible:outline-[#f2d084] sm:ms-0"
            >
              <span>Back to top</span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-[#f2d084]/30 bg-white/[0.05] transition duration-200 group-hover:-translate-y-[2px] group-hover:border-[#f2d084] group-hover:bg-[#f2d084] group-hover:text-[#102A56] motion-reduce:transition-none">
                <ChevronDownIcon size={16} className="block rotate-180" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}