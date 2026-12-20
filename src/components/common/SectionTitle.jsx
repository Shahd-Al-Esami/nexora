
export default function SectionTitle({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
  light = false,
  as: Heading = "h2",
  className = "",
}) {
  const isCenter = align === "center";

// divide title for colored feautred part 

  let titleContent = title;
  if (highlight && title?.includes(highlight)) {
    const [before, ...rest] = title.split(highlight);
    const after = rest.join(highlight);
    titleContent = (
      <>
        {before}
        <span
          className={`bg-gradient-to-l bg-clip-text text-transparent ${
            light ? "from-white to-[#9CC3FF]" : "from-[#0043FE] to-[#102A56]"
          }`}
        >
          {highlight}
        </span>
        {after}
      </>
    );
  }

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? "items-center text-center" : "items-start text-start"
      } ${className}`}
    >
      {/* badge */}
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold ${
            light ? "bg-white/15 text-white" : "bg-[#E6F0FF] text-[#0043FE]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-2 animate-pulse rounded-full ${
              light ? "bg-white" : "bg-[#0043FE]"
            }`}
          />
          {eyebrow}
        </span>
      )}

      {/* title */}
      <Heading
        className={`text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#102A56]"
        }`}
      >
        {titleContent}
      </Heading>

      {/* الشريط التزييني */}
      <span
        aria-hidden="true"
        className={`h-1.5 w-16 rounded-full bg-gradient-to-l ${
          light ? "from-white to-[#9CC3FF]" : "from-[#0043FE] to-[#3898FF]"
        }`}
      />

      {subtitle && (
        <p
          className={`max-w-2xl text-base leading-8 sm:text-lg ${
            light ? "text-white/80" : "text-[#5B6B86]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}