import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Search, SlidersHorizontal } from "lucide-react";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

const filterFocusBox =
  "focus-within:border-[#0043FE] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#0043FE]/15";

const LEVELS = [
  { id: "All", label: "Level: All Levels" },
  { id: "Beginner", label: "Level: Beginner" },
  { id: "Intermediate", label: "Level: Intermediate" },
  { id: "Advanced", label: "Level: Advanced" },
];

const SORT_OPTIONS = [
  { id: "default", label: "Sort: Default" },
  { id: "rating", label: "Sort: Highest Rated" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
];

function FilterDropdown({ id, value, onChange, options, ariaLabel }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  const selected = options.find((o) => o.id === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const onDocClick = (e) => {
      if (!wrapRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className={`group relative w-full min-w-0 rounded-2xl transition ${
        open ? "ring-4 ring-[#0043FE]/15" : ""
      } focus-within:ring-4 focus-within:ring-[#0043FE]/15`}
    >
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full min-w-0 items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-start text-xs font-bold text-[#102A56] transition focus:outline-none sm:py-3 ${
          open
            ? "border-[#0043FE] bg-white"
            : "border-slate-200 bg-[#F4F6FA] hover:border-[#0043FE]/40 hover:bg-white"
        } ${focusRing}`}
      >
        <span className="min-w-0 truncate">{selected?.label}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
            open
              ? "rotate-180 text-[#0043FE]"
              : "text-[#102A56]/70 group-focus-within:text-[#0043FE]"
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute inset-x-0 top-[calc(100%+6px)] z-40 max-h-60 overflow-y-auto rounded-2xl border border-[#102A56]/12 bg-white p-1.5 shadow-[0_18px_40px_-16px_rgba(16,42,86,0.35)]"
        >
          {options.map((opt) => {
            const active = opt.id === value;
            return (
              <li key={opt.id} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-start text-xs font-bold transition ${
                    active
                      ? "bg-[#0043FE] text-white"
                      : "text-[#102A56] hover:bg-[#F4F6FA]"
                  } ${focusRing}`}
                >
                  <span className="truncate">{opt.label}</span>
                  {active && <Check size={14} className="shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function CoursesToolbar({
  categories = [],
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedLevel,
  onLevelChange,
  onlyFeatured,
  onToggleFeatured,
  featuredCount = 0,
  sortBy,
  onSortChange,
  totalCount,
  filteredCount,
  onReset,
}) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const searchInputRef = useRef(null);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedLevel !== "All" ||
    onlyFeatured ||
    sortBy !== "default";

  const activeFilterCount = [
    selectedCategory !== "All",
    selectedLevel !== "All",
    onlyFeatured,
    sortBy !== "default",
  ].filter(Boolean).length;

  return (
    <section
      aria-label="Course search and filters"
      className="relative z-10 w-full max-w-full min-w-0 overflow-visible rounded-2xl border border-[#102A56]/10 bg-white p-3 shadow-[0_14px_34px_-22px_rgba(16,42,86,0.3)] sm:rounded-3xl sm:p-6"
    >
      {/* صف 1: البحث + زر تبديل الفلاتر على الموبايل */}
      <div className="grid w-full min-w-0 gap-2.5 sm:gap-4 lg:grid-cols-12 lg:items-center">
        <div className="flex w-full min-w-0 items-center gap-2 lg:col-span-6">
          <div
            onClick={() => searchInputRef.current?.focus()}
            className={`group flex w-full min-w-0 flex-1 cursor-text items-center gap-2 rounded-2xl border border-slate-200 bg-[#F4F6FA] px-3 py-2.5 transition sm:gap-2.5 sm:px-3.5 sm:py-3 ${filterFocusBox}`}
          >
            <Search
              size={16}
              aria-hidden="true"
              className="shrink-0 text-slate-400 transition-colors group-focus-within:text-[#0043FE]"
            />
            <label htmlFor="courses-search" className="sr-only">
              Search courses by title or instructor
            </label>
            <input
              ref={searchInputRef}
              id="courses-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search courses by title or instructor..."
              className="w-full min-w-0 flex-1 bg-transparent text-sm font-medium text-[#102A56] placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="courses-collapsible-filters"
            onClick={() => setFiltersOpen((prev) => !prev)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-bold transition focus:outline-none sm:hidden ${
              filtersOpen
                ? "border-[#0043FE] bg-white text-[#0043FE] ring-4 ring-[#0043FE]/15"
                : "border-slate-200 bg-[#F4F6FA] text-[#102A56] hover:border-[#0043FE]/40 hover:bg-[#E6F0FF] hover:text-[#0043FE]"
            } ${focusRing}`}
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-[#0043FE] px-1.5 py-0.5 text-[10px] text-white">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown
              size={14}
              aria-hidden="true"
              className={`transition-transform duration-300 motion-reduce:transition-none ${
                filtersOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* المستوى والترتيب: مضغوط ومطوي تحت sm حتى الضغط */}
        <div
          id="courses-collapsible-filters"
          className={`grid w-full min-w-0 transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none sm:block lg:col-span-6 ${
            filtersOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0 sm:opacity-100"
          }`}
        >
          <div className="grid w-full min-w-0 grid-cols-1 gap-2.5 overflow-hidden sm:grid-cols-2 sm:gap-4 sm:overflow-visible">
            <FilterDropdown
              id="courses-level"
              ariaLabel="Filter by level"
              value={selectedLevel}
              onChange={onLevelChange}
              options={LEVELS}
            />

            <FilterDropdown
              id="courses-sort"
              ariaLabel="Sort courses"
              value={sortBy}
              onChange={onSortChange}
              options={SORT_OPTIONS}
            />
          </div>
        </div>
      </div>

      {/* صف 2: التصنيفات + تبديل عرض الكل / Featured */}
      <div
        className={`grid w-full min-w-0 transition-[grid-template-rows,opacity,margin-top] duration-300 ease-out motion-reduce:transition-none sm:mt-4 sm:block sm:opacity-100 ${
          filtersOpen
            ? "mt-2.5 grid-rows-[1fr] opacity-100"
            : "mt-0 grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="flex w-full min-w-0 flex-col gap-3 overflow-hidden border-t border-slate-100 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:overflow-visible sm:pt-4">
          <div
            role="group"
            aria-label="Filter by category"
            className="flex w-full min-w-0 flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold whitespace-nowrap transition active:scale-95 ${
                    isActive
                      ? "bg-[#0043FE] text-white shadow-[0_8px_20px_-8px_rgba(0,67,254,0.8)]"
                      : "bg-[#F4F6FA] text-[#102A56] hover:bg-[#E6F0FF] hover:text-[#0043FE]"
                  } ${focusRing}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Course selection mode"
            className={`inline-flex w-fit shrink-0 items-center self-start rounded-full border border-[#102A56]/12 bg-[#F4F6FA] p-1 transition sm:self-auto ${filterFocusBox}`}
          >
            <button
              type="button"
              aria-pressed={!onlyFeatured}
              onClick={() => onToggleFeatured(false)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                !onlyFeatured
                  ? "bg-[#102A56] text-white shadow-sm"
                  : "text-[#102A56] hover:text-[#0043FE]"
              } ${focusRing}`}
            >
              All Courses
            </button>
            <button
              type="button"
              aria-pressed={onlyFeatured}
              onClick={() => onToggleFeatured(true)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                onlyFeatured
                  ? "bg-[#102A56] text-white shadow-sm"
                  : "text-[#102A56] hover:text-[#0043FE]"
              } ${focusRing}`}
            >
              <span>Featured</span>
              <span className="rounded-full bg-[#0043FE] px-1.5 py-0.5 text-[10px] text-white">
                {featuredCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* عدّاد النتائج + زر المسح */}
      <div className="mt-2.5 flex w-full min-w-0 flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs text-slate-500 sm:mt-4 sm:gap-3 sm:pt-4">
        <p className="min-w-0">
          Showing{" "}
          <span className="font-extrabold text-[#102A56]">{filteredCount}</span> of{" "}
          <span className="font-extrabold text-[#102A56]">{totalCount}</span> courses
          {onlyFeatured ? " (featured only)" : ""}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className={`shrink-0 font-bold text-[#0043FE] hover:underline ${focusRing}`}
          >
            Reset filters
          </button>
        )}
      </div>
    </section>
  );
}