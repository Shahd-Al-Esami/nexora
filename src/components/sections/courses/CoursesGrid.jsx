// src/components/courses/CoursesGrid.jsx
import CourseCard from "../../ui/CourseCard";

export default function CoursesGrid({ courses = [] }) {
  return (
    <section aria-label="Courses list" className="mt-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}