import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCourseById } from "../data/courses";
import MetaPage from "../components/SEO/MetaPage";
import CourseHero from "../components/sections/course-details/CourseHero";
import CourseOverview from "../components/sections/course-details/CourseOverview";
import CourseCurriculum from "../components/sections/course-details/CourseCurriculum";
import CourseInstructor from "../components/sections/course-details/CourseInstructor";
import CourseEnrollCard from "../components/sections/course-details/CourseEnrollCard";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(() => getCourseById(id));
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const found = getCourseById(id);
    setCourse(found);
    setSelectedVideoId(found?.videos?.[0]?.id ?? null);
    setEnrolled(false);
  }, [id]);

  const activeVideo = useMemo(() => {
    if (!course) return null;
    if (course.videos?.length) {
      return (
        course.videos.find((v) => v.id === selectedVideoId) ?? course.videos[0]
      );
    }
    if (course.previewVideo) {
      return {
        id: "preview",
        title: `${course.title} — Preview`,
        duration: "",
        url: course.previewVideo,
      };
    }
    return null;
  }, [course, selectedVideoId]);

  if (!course) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <MetaPage
          title="Course Not Found | Nexora"
          description="The requested course could not be found."
          canonical="https://nexora.example/courses"
          lang="en"
          dir="ltr"
          locale="en_US"
        />
        <h1 className="text-3xl font-extrabold text-[#102A56]">
          Course not found
        </h1>
        <p className="mt-3 text-slate-600">
          This course link may be outdated or invalid. Explore our full catalog
          instead.
        </p>
        <button
          type="button"
          onClick={() => navigate("/courses")}
          className="mt-7 rounded-full bg-[#0043FE] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#102A56]"
        >
          Browse Courses
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F6FA] pb-20">
      <MetaPage
        title={`${course.title} | Nexora`}
        description={course.shortDescription || course.description}
        canonical={`https://nexora-52j.pages.dev/courses/${course.id}`}
        lang="en"
        dir="ltr"
        locale="en_US"
      />
      <CourseHero course={course}  />

    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">

  <div className="grid min-w-0 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start">
    <div className="min-w-0 space-y-6 sm:space-y-8 lg:col-span-8">

      <CourseOverview
        description={course.description || course.shortDescription}
        outcomes={course.outcomes}
      />

      <CourseCurriculum
        curriculum={course.curriculum}
        videos={course.videos}
        activeVideoId={activeVideo?.id}
      />

      <CourseInstructor instructor={course.instructor} />
    </div>

    <CourseEnrollCard
      course={course}
      enrolled={enrolled}
      onEnroll={() => setEnrolled(true)}
    />
  </div>
</div>
</main>
  );
}