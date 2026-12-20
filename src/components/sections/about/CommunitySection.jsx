import { MessageSquareHeart, Users2, Sparkles, GitPullRequest } from "lucide-react";

const COMMUNITY_PILLARS = [
  {
    title: "Code & Design Critiques",
    description:
      "Share pull requests, Figma components, or campaign drafts and get actionable feedback from peers and mentors.",
    tag: "Peer Review",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    Icon: GitPullRequest,
  },
  {
    title: "Squad Study & Build Rooms",
    description:
      "Join cross-track cohorts where developers, designers, and marketers ship capstone projects together.",
    tag: "Team Cohorts",
    image:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80",
    Icon: Users2,
  },
  {
    title: "Live Mentor Office Hours",
    description:
      "Unblock architecture bugs, portfolio gaps, or attribution questions without waiting days for a reply.",
    tag: "Always-On Support",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    Icon: MessageSquareHeart,
  },
];

const HIGHLIGHTS = [
  "Active track channels for Programming, Design, and Marketing",
  "Weekly accountability check-ins and project showcases",
  "Respectful, judgment-free Q&A threads with real examples",
];

export default function CommunitySection() {
  return (
    <section
      aria-labelledby="community-heading"
      className="relative overflow-hidden bg-[#F4F6FA] py-20 text-[#102A56] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* رأس القسم */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0043FE]/20 bg-[#E6F0FF] px-3.5 py-1 text-xs font-bold text-[#0043FE]">
              <Sparkles size={13} aria-hidden="true" />
              Supportive Community
            </span>
            <h2
              id="community-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-[#060d1f] sm:text-4xl"
            >
              You Never Build Alone Inside Nexora
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Great courses teach syntax and frameworks; collaborative teams turn them
              into habits. Every learner joins pods where teammates unblock each other
              and celebrate real shipping milestones.
            </p>
          </div>

          {/* نقاط سريعة */}
          <ul className="space-y-2.5 rounded-2xl border border-[#102A56]/10 bg-white p-5 text-xs font-semibold text-[#102A56] shadow-sm lg:col-span-5">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0043FE]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* بطاقات المجتمع مع الصور */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {COMMUNITY_PILLARS.map(({ title, description, tag, image, Icon }) => (
            <article
              key={title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#102A56]/10 bg-white shadow-[0_16px_40px_-28px_rgba(16,42,86,0.35)] transition duration-500 hover:-translate-y-1.5 hover:border-[#0043FE]/35"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060d1f]">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060d1f]/75 via-transparent to-transparent"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#060d1f]/80 px-3 py-1 text-[0.68rem] font-bold text-[#f2d084] backdrop-blur-md">
                  <Icon size={12} aria-hidden="true" />
                  {tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-extrabold text-[#060d1f] transition-colors group-hover:text-[#0043FE]">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}