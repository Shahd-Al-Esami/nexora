import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { COURSES, COURSE_CATEGORIES } from "../data/courses";
import { filterCourses } from "../components/sections/courses/filterCourses";
import MetaPage from "../components/SEO/MetaPage";
import HeroCourses from "../components/sections/courses/HeroCourses";
import CoursesToolbar from "../components/sections/courses/CoursesToolbar";
import CoursesGrid from "../components/sections/courses/CoursesGrid";
import CoursesEmptyState from "../components/sections/courses/CoursesEmptyState";
import Button from "../components/common/Button";

const PAGE_SIZE = 9;
const VALID_CATEGORY_IDS = new Set(COURSE_CATEGORIES.map((item) => item.id));
const VALID_LEVELS = new Set(["All", "Beginner", "Intermediate", "Advanced"]);
const VALID_SORTS = new Set(["featured", "rating", "price-asc", "price-desc"]);

const DEFAULT_FILTERS = {
  searchQuery: "",
  category: "All",
  level: "All",
  onlyFeatured: false,
  sortBy: "featured",
};

function parseFiltersFromParams(searchParams) {
  const q = searchParams.get("q") ?? DEFAULT_FILTERS.searchQuery;

  const rawCategory = searchParams.get("category") ?? DEFAULT_FILTERS.category;
  const category = VALID_CATEGORY_IDS.has(rawCategory)
    ? rawCategory
    : DEFAULT_FILTERS.category;

  const rawLevel = searchParams.get("level") ?? DEFAULT_FILTERS.level;
  const level = VALID_LEVELS.has(rawLevel) ? rawLevel : DEFAULT_FILTERS.level;

  const onlyFeatured = searchParams.get("featured") === "1";

  const rawSort = searchParams.get("sort") ?? DEFAULT_FILTERS.sortBy;
  const sortBy = VALID_SORTS.has(rawSort) ? rawSort : DEFAULT_FILTERS.sortBy;

  return { q, category, level, onlyFeatured, sortBy };
}

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // المصدر الوحيد للحقيقة: نقرأ الفلاتر مباشرة من الرابط
  const filters = useMemo(() => parseFiltersFromParams(searchParams), [searchParams]);
  const filterSignature = `${filters.q}|${filters.category}|${filters.level}|${filters.onlyFeatured}|${filters.sortBy}`;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // إعادة ضبط عدد الكورسات المعروضة عند تغيير أي فلتر أو بعد تحميل صفحة جديدة
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filterSignature]);

  const updateParams = useCallback(
    (updater) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          updater(next);
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const handleSearchChange = useCallback(
    (value) => {
      updateParams((params) => {
        if (value.trim()) params.set("q", value);
        else params.delete("q");
      });
    },
    [updateParams]
  );

  const handleCategoryChange = useCallback(
    (category) => {
      const nextCategory = VALID_CATEGORY_IDS.has(category)
        ? category
        : DEFAULT_FILTERS.category;
      updateParams((params) => {
        if (nextCategory !== DEFAULT_FILTERS.category) {
          params.set("category", nextCategory);
        } else {
          params.delete("category");
        }
      });
    },
    [updateParams]
  );

  const handleLevelChange = useCallback(
    (level) => {
      const nextLevel = VALID_LEVELS.has(level) ? level : DEFAULT_FILTERS.level;
      updateParams((params) => {
        if (nextLevel !== DEFAULT_FILTERS.level) {
          params.set("level", nextLevel);
        } else {
          params.delete("level");
        }
      });
    },
    [updateParams]
  );

  const handleToggleFeatured = useCallback(
    (checked) => {
      updateParams((params) => {
        if (Boolean(checked)) params.set("featured", "1");
        else params.delete("featured");
      });
    },
    [updateParams]
  );

  const handleSortChange = useCallback(
    (nextSort) => {
      const validSort = VALID_SORTS.has(nextSort)
        ? nextSort
        : DEFAULT_FILTERS.sortBy;
      updateParams((params) => {
        if (validSort !== DEFAULT_FILTERS.sortBy) {
          params.set("sort", validSort);
        } else {
          params.delete("sort");
        }
      });
    },
    [updateParams]
  );

  const handleLoadMore = useCallback(() => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  }, []);

  const handleResetFilters = useCallback(() => {
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const featuredCount = useMemo(
    () => COURSES.filter((course) => Boolean(course.featured)).length,
    []
  );

  const filteredCourses = useMemo(
    () =>
      filterCourses(COURSES, {
        searchQuery: filters.q,
        selectedCategory: filters.category,
        selectedLevel: filters.level,
        onlyFeatured: filters.onlyFeatured,
        sortBy: filters.sortBy,
      }),
    [filters]
  );

  const displayedCourses = useMemo(
    () => filteredCourses.slice(0, visibleCount),
    [filteredCourses, visibleCount]
  );

  const remainingCount = Math.max(
    0,
    filteredCourses.length - displayedCourses.length
  );

  return (
    <main className="min-h-screen bg-[#F4F6FA] pb-20">
      <MetaPage
        title="Courses | Nexora"
        description="Explore programming, design, and marketing courses with instant search, category and level filters, and rating or price sorting."
        canonical="https://nexora-52j.pages.dev/courses"
        lang="en"
        dir="ltr"
        locale="en_US"
      />

      <HeroCourses />

      <div className="mx-auto -mt-10 max-w-6xl px-6">
        <CoursesToolbar
          categories={COURSE_CATEGORIES}
          searchQuery={filters.q}
          onSearchChange={handleSearchChange}
          selectedCategory={filters.category}
          onCategoryChange={handleCategoryChange}
          selectedLevel={filters.level}
          onLevelChange={handleLevelChange}
          onlyFeatured={filters.onlyFeatured}
          onToggleFeatured={handleToggleFeatured}
          featuredCount={featuredCount}
          sortBy={filters.sortBy}
          onSortChange={handleSortChange}
          totalCount={COURSES.length}
          filteredCount={filteredCourses.length}
          onReset={handleResetFilters}
        />

        {displayedCourses.length > 0 ? (
          <>
            <CoursesGrid courses={displayedCourses} />

            {remainingCount > 0 && (
              <div className="mt-10 flex flex-col items-center gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={handleLoadMore}
                >
                  Load More Courses ({Math.min(PAGE_SIZE, remainingCount)} more)
                </Button>
                <p className="text-xs font-semibold text-slate-500">
                  Showing {displayedCourses.length} of {filteredCourses.length}{" "}
                  courses
                </p>
              </div>
            )}
          </>
        ) : (
          <CoursesEmptyState
            searchQuery={filters.q}
            onReset={handleResetFilters}
          />
        )}
      </div>
    </main>
  );
}