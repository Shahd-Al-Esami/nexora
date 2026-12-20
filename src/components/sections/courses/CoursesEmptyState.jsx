// src/components/courses/CoursesEmptyState.jsx
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

export default function CoursesEmptyState({ searchQuery, onReset }) {
  return (
    <section className="mt-8 rounded-3xl border border-dashed border-[#102A56]/20 bg-white px-6 py-16 text-center">
      <h2 className="text-xl font-extrabold text-[#102A56]">No matching courses</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        {searchQuery
          ? `We couldn't find any course matching "${searchQuery}". Try another keyword or clear your filters.`
          : "No courses match the selected category and sorting criteria."}
      </p>
      <button
        type="button"
        onClick={onReset}
        className={`mt-6 rounded-full bg-[#0043FE] px-6 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#102A56] active:scale-95 ${focusRing}`}
      >
        Clear all filters
      </button>
    </section>
  );
}