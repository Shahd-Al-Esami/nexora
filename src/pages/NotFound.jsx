import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import SectionTitle from "../components/common/SectionTitle";
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenIcon,
  CodeIcon,
  GraduationCapIcon,
  LayersIcon,
  PaletteIcon,
  SearchIcon,
} from "../icons/index";



const FLOATING = [
  { Icon: BookOpenIcon, position: "start-[3%] top-[6%]", delay: "0s" },
  { Icon: CodeIcon, position: "end-[2%] top-[14%]", delay: "1.2s", filled: true },
  { Icon: PaletteIcon, position: "start-0 bottom-[8%]", delay: "2.4s", filled: true },
  { Icon: AwardIcon, position: "end-[1%] bottom-0", delay: "0.6s" },
  { Icon: LayersIcon, position: "end-[26%] -top-4", delay: "1.8s", hideOnMobile: true },
];

function Zero() {
  return (
    <span className="relative inline-grid size-[0.74em] place-items-center rounded-full bg-gradient-to-br from-primary to-navy p-[0.15em] shadow-glow">
      <span className="grid size-full place-items-center rounded-full bg-white shadow-inner">
        <SearchIcon
          strokeWidth={2.2}
          className="size-[0.3em] animate-float-slow text-primary"
        />
      </span>

      <span className="absolute -end-[0.08em] -top-[0.12em] grid size-[0.3em] rotate-12 animate-float place-items-center rounded-full bg-white shadow-card ring-1 ring-line">
        <GraduationCapIcon className="size-[55%] text-navy" />
      </span>
    </span>
  );
}

export default function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Page Not Found | Nexora";
  }, []);

  // navigate to the previous page if there is history, otherwise go home
  const goBack = () =>
    window.history.state?.idx > 0 ? navigate(-1) : navigate("/");

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]">
        <div className="absolute -start-24 -top-24 size-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-20 -end-24 size-[28rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute inset-0 opacity-70 [background-image:radial-gradient(var(--color-line)_1.5px,transparent_1.5px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>

      <div className="container-page flex min-h-screen flex-col items-center justify-center py-12 text-center md:py-20">
        <div className="relative mx-auto w-full max-w-2xl">
          {FLOATING.map(({ Icon, position, delay, filled, hideOnMobile }) => (
            <span
              key={position}
              aria-hidden="true"
              style={{ animationDelay: delay }}
              className={`absolute ${position} ${
                hideOnMobile ? "hidden sm:grid" : "grid"
              } size-11 animate-float place-items-center rounded-2xl shadow-card sm:size-14 ${
                filled
                  ? "bg-gradient-to-br from-primary to-navy text-white"
                  : "bg-white text-primary ring-1 ring-line"
              }`}
            >
              <Icon size={22} />
            </span>
          ))}

          <div
            dir="ltr"
            aria-hidden="true"
            className="relative flex items-center justify-center gap-1 py-6 text-[7rem] font-extrabold leading-none sm:gap-4 sm:text-[11rem] lg:text-[14rem]"
          >
            <span className="text-gradient">4</span>
            <Zero />
            <span className="text-gradient">4</span>
          </div>
        </div>

        <SectionTitle
          as="h1"
          eyebrow="Error 404"
          title="Oops! Page Not Found"
          highlight="Not Found"
          subtitle="The page you're looking for might have been moved, deleted, or never existed."
          className="mt-4"
        />

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button
            to="/"
            size="lg"
            icon={<ArrowRightIcon size={16} />}
            className="w-full sm:w-auto"
          >
            Back to Home
          </Button>
        
        </div>
      </div>
    </section>
  );
}