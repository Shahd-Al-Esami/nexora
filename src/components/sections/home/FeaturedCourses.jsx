import { useRef } from "react";
import Button from "../../common/Button";
import CourseCard from "../../ui/CourseCard";
import SectionTitle from "../../common/SectionTitle";
import { COURSES } from "../../../data/courses";
import { ArrowRightIcon } from "../../../icons";
import useScrollReveal from "../../../hooks/useScrollReveal";

/** الدورات المميزة: تُقرأ من courses.js (الدورات اللي featured: true) */
export default function FeaturedCourses() {
  const root = useRef(null);
  useScrollReveal(root);

  const featured = COURSES.filter((course) => course.featured).slice(0, 6);

  return (
    <section ref={root} id="featured" className="section">
      <div className="container-page mt-3">
        <div data-reveal>
          <SectionTitle
            // eyebrow="Featured Courses"
            title="Start with our most popular courses"
            highlight="most popular"
            subtitle="Hand-picked courses loved by thousands of learners, taught by industry experts."
          />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <div key={course.id} data-reveal>
              <CourseCard course={course} />
            </div>
          ))}
        </div>

        <div data-reveal className="mt-12 text-center">
          <Button to="/courses" variant="outline" size="lg" icon={<ArrowRightIcon size={16} />}>
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
}