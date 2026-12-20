// src/components/sections/courses/filterCourses.js
export function filterCourses(
  courses,
  {
    searchQuery = "",
    selectedCategory = "All",
    selectedLevel = "All",
    onlyFeatured = false,
    sortBy = "default",
  }
) {
  const query = searchQuery.trim().toLowerCase();

  const filtered = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;

    const courseLevel = (course.level ?? "").toLowerCase();
    const matchesLevel =
      selectedLevel === "All" || courseLevel === selectedLevel.toLowerCase();

    const matchesFeatured = !onlyFeatured || Boolean(course.featured);

    const instructorName =
      typeof course.instructor === "string"
        ? course.instructor
        : course.instructor?.name ?? "";

    const matchesQuery =
      !query ||
      course.title?.toLowerCase().includes(query) ||
      instructorName.toLowerCase().includes(query);

    return matchesCategory && matchesLevel && matchesFeatured && matchesQuery;
  });

  if (sortBy === "default") return filtered;

  const sorted = [...filtered];

  const sorters = {
    "rating-desc": (a, b) => Number(b.rating ?? 0) - Number(a.rating ?? 0),
    "price-asc": (a, b) => Number(a.price ?? 0) - Number(b.price ?? 0),
    "price-desc": (a, b) => Number(b.price ?? 0) - Number(a.price ?? 0),
  };

  return sorters[sortBy] ? sorted.sort(sorters[sortBy]) : sorted;
}