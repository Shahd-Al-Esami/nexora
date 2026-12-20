
import herocourses from "../../../assets/images/herocourses.png";

const HeroCourses = () => {
  return (
    
<section className="relative isolate overflow-hidden pt-28 pb-20 text-white sm:pb-24">
        <img
          src={herocourses}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-r from-[#060d1f]/95 via-[#102A56]/75 to-[#060d1f]/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-[#f2d084]/70 to-transparent"
        />

        <div className="relative z-20 mx-auto max-w-6xl px-6">
          <span className="inline-block rounded-full border border-[#f2d084]/35 bg-white/10 px-3.5 py-1 text-xs font-bold text-[#f2d084] backdrop-blur-sm">
            Course Catalog
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Learn Beyond Limits
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200/90 sm:text-base">
            Filter by track and level, search instantly by course name, and sort by
            featured cohorts, ratings, or tuition to find your next step.
          </p>
        </div>
      </section>
  )
}

export default HeroCourses





