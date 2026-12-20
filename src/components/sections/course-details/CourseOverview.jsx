export default function CourseOverview({ description, outcomes = [] }) {
  return (
    <section className="rounded-3xl border border-[#102A56]/10 bg-white p-6 sm:p-8">
      <h2 className="text-xl font-extrabold text-[#102A56]">About This Course</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
        {description}
      </p>

      {outcomes.length > 0 && (
        <div className="mt-6 border-t border-slate-100 pt-6">
          <h3 className="text-base font-extrabold text-[#102A56]">
            What You&apos;ll Achieve
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {outcomes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-2xl bg-[#F4F6FA] p-3.5 text-sm font-medium text-[#102A56]"
              >
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[#0043FE]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}