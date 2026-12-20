import { useState } from "react";
import Reveal from "../../common/Reveal";
import { ChevronDownIcon } from "../../../icons/index";

/* ─── Stylized Colored World Map (SVG + gradients + connection arcs) ─── */
function WorldMap() {
  return (
    <div className="relative w-full max-w-none">
      <svg
        viewBox="0 0 900 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full rounded-xl"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nxOcean" x1="0" y1="0" x2="900" y2="450" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#07193f" />
            <stop offset="55%" stopColor="#0d2963" />
            <stop offset="100%" stopColor="#081d4a" />
          </linearGradient>

          <linearGradient id="nxLandPrimary" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0043FE" stopOpacity="0.72" />
          </linearGradient>

          <linearGradient id="nxLandGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.7" />
          </linearGradient>

          <linearGradient id="nxLandEmerald" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.65" />
          </linearGradient>

          <linearGradient id="nxArc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f2d084" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#f2d084" stopOpacity="0.15" />
          </linearGradient>

          <filter id="nxGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ocean base */}
        <rect width="900" height="450" rx="16" fill="url(#nxOcean)" />

        {/* Subtle latitude / longitude grid */}
        {[75, 150, 225, 300, 375].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="900"
            y2={y}
            stroke="#93c5fd"
            strokeWidth="0.6"
            opacity="0.12"
            strokeDasharray="5 7"
          />
        ))}
        {[150, 300, 450, 600, 750].map((x) => (
          <line
            key={x}
            x1={x}
            y1="0"
            x2={x}
            y2="450"
            stroke="#93c5fd"
            strokeWidth="0.6"
            opacity="0.12"
            strokeDasharray="5 7"
          />
        ))}

        {/* North America */}
        <path
          d="M95 82 L145 62 L205 64 L252 84 L274 114 L254 148 L222 178 L204 214 L188 248 L164 258 L146 234 L122 214 L102 184 L74 162 L66 132 L80 102 Z"
          fill="url(#nxLandPrimary)"
          stroke="#93c5fd"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Central America */}
        <path
          d="M188 248 L214 260 L232 280 L212 290 L190 274 L179 258 Z"
          fill="url(#nxLandGold)"
          stroke="#93c5fd"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* South America */}
        <path
          d="M214 292 L250 286 L286 306 L304 342 L288 392 L256 424 L228 416 L212 380 L198 342 L200 310 Z"
          fill="url(#nxLandEmerald)"
          stroke="#93c5fd"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Greenland */}
        <path
          d="M295 36 L348 26 L372 46 L354 72 L310 74 L288 56 Z"
          fill="#1e3a8a"
          fillOpacity="0.7"
          stroke="#60a5fa"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Scandinavia */}
        <path
          d="M412 46 L444 38 L462 56 L450 86 L426 88 L412 70 Z"
          fill="url(#nxLandGold)"
          stroke="#93c5fd"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Europe */}
        <path
          d="M386 96 L424 88 L466 90 L494 108 L484 134 L452 140 L418 136 L390 144 L374 126 Z"
          fill="url(#nxLandPrimary)"
          stroke="#93c5fd"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Africa */}
        <path
          d="M386 156 L432 148 L476 162 L506 196 L502 246 L482 302 L450 338 L422 332 L404 294 L378 258 L364 216 L368 178 Z"
          fill="url(#nxLandEmerald)"
          stroke="#93c5fd"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Middle East */}
        <path
          d="M486 144 L530 142 L556 166 L544 198 L512 198 L490 174 Z"
          fill="url(#nxLandGold)"
          stroke="#fde68a"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Asia */}
        <path
          d="M494 74 L568 54 L658 58 L742 78 L784 114 L760 156 L706 178 L646 184 L588 172 L548 150 L504 128 Z"
          fill="url(#nxLandPrimary)"
          stroke="#93c5fd"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* India */}
        <path
          d="M582 174 L624 174 L636 206 L614 248 L592 246 L574 208 Z"
          fill="url(#nxLandGold)"
          stroke="#93c5fd"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Southeast Asia */}
        <path
          d="M656 188 L704 186 L732 214 L716 244 L678 238 L658 214 Z"
          fill="url(#nxLandEmerald)"
          stroke="#93c5fd"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Australia */}
        <path
          d="M684 304 L744 288 L796 304 L812 346 L786 384 L732 388 L688 366 L674 334 Z"
          fill="url(#nxLandGold)"
          stroke="#93c5fd"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Animated connection arcs between hubs */}
        <path
          d="M190 145 Q 305 42 418 106"
          stroke="url(#nxArc)"
          strokeWidth="2"
          strokeDasharray="6 6"
          fill="none"
        />
        <path
          d="M418 106 Q 565 112 688 214"
          stroke="url(#nxArc)"
          strokeWidth="2"
          strokeDasharray="6 6"
          fill="none"
        />
        <path
          d="M190 145 Q 435 280 688 214"
          stroke="url(#nxArc)"
          strokeWidth="1.4"
          strokeDasharray="4 8"
          opacity="0.7"
          fill="none"
        />

        {/* Glowing pulse dots on 3 cities */}
        <PulseDot cx={190} cy={145} color="#f2d084" />
        <PulseDot cx={418} cy={106} color="#60a5fa" delay="0.6s" />
        <PulseDot cx={688} cy={214} color="#34d399" delay="1.2s" />
      </svg>

      {/* City labels */}
      <div className="pointer-events-none absolute inset-0">
        <CityLabel label="New York" xPct={21} yPct={31} accent="bg-[#d97706] text-white" />
        <CityLabel label="London" xPct={46.5} yPct={22} accent="bg-[#0043FE] text-white" />
        <CityLabel label="Singapore" xPct={76.5} yPct={46} accent="bg-[#059669] text-white" />
      </div>
    </div>
  );
}

function PulseDot({ cx, cy, color = "#60a5fa", delay = "0s" }) {
  return (
    <g filter="url(#nxGlow)">
      <circle cx={cx} cy={cy} r="12" fill={color} opacity="0.22">
        <animate attributeName="r" values="8;20;8" dur="2.6s" begin={delay} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.35;0;0.35" dur="2.6s" begin={delay} repeatCount="indefinite" />
      </circle>
      <circle cx={cx} cy={cy} r="6.5" fill={color} />
      <circle cx={cx} cy={cy} r="2.6" fill="#ffffff" />
    </g>
  );
}

function CityLabel({ label, xPct, yPct, accent }) {
  return (
    <span
      className={`mb-1 inline-flex -translate-x-1/2 -translate-y-full items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold whitespace-nowrap shadow-md ring-1 ring-white/40 ${accent}`}
      style={{ left: `${xPct}%`, top: `${yPct}%`, position: "absolute" }}
    >
      <span className="size-1.5 rounded-full bg-white" />
      {label}
    </span>
  );
}

/* ─── Social icons ─── */
const SOCIALS = [
  {
    label: "Twitter / X",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
      </svg>
    ),
  },
];

/* ─── Info cards ─── */
function InfoCard({ icon, title, children }) {
  return (
    <div className="card card-hover p-6">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F0FF] text-[#0043FE]">
        {icon}
      </div>
      <h3 className="font-bold text-[#102A56]">{title}</h3>
      <div className="mt-2 text-sm text-[#5B6B86]">{children}</div>
    </div>
  );
}

/* ─── FAQ Accordion ─── */
const FAQ_ITEMS = [
  {
    q: "How do I enroll in a course?",
    a: "Browse our course catalog, select the course you want, and click Enroll. If you don't have an account yet, you'll be prompted to create one — it only takes a minute.",
  },
  {
    q: "Are certificates recognized by employers?",
    a: "Yes. Nexora certificates are issued upon course completion and are recognized by a growing network of partner companies. Each certificate includes a unique verification link employers can use to confirm authenticity.",
  },
  {
    q: "Can I learn at my own pace?",
    a: "Absolutely. All Nexora courses are self-paced with lifetime access. You can pause, rewind, and revisit any lesson whenever it suits your schedule.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, and selected regional payment methods. All transactions are secured with SSL encryption.",
  },
];

function FAQItem({ question, answer, open, onToggle }) {
  return (
    <div className="border-b border-[#dce4f2] last:border-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-[#102A56] transition-colors duration-200 hover:text-[#0043FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]"
        aria-expanded={open}
      >
        <span className="text-sm sm:text-base">{question}</span>
        <span
          className="shrink-0 text-[#0043FE] transition-transform duration-300"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
          aria-hidden
        >
          <ChevronDownIcon size={20} />
        </span>
      </button>
      <div
        className="overflow-hidden text-[#5B6B86] transition-all duration-300 ease-in-out"
        style={{
          maxHeight: open ? "300px" : "0px",
          opacity: open ? 1 : 0,
          paddingBottom: open ? "1.25rem" : "0",
        }}
      >
        <p className="text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function ContactInfo() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (i) => setOpenFaq((prev) => (prev === i ? null : i));

  return (
    <section className="section bg-white">
      <div className="container-page">
        {/* ── section header ── */}
        <Reveal>
          <div className="mb-12 text-center">
            <span className="badge mb-3">Find Us</span>
            <h2 className="text-3xl font-extrabold text-[#102A56] md:text-4xl">
              Connect with Nexora
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[#5B6B86]">
              We serve learners and partners worldwide. Wherever you are, Nexora
              is within reach.
            </p>
          </div>
        </Reveal>

        {/* ── map + cards grid ── */}
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start xl:gap-14">
          {/* world map */}
          <Reveal>
            <div className="rounded-[1.25rem] border border-[#1e3a8a]/30 bg-gradient-to-br from-[#061636] via-[#0b2354] to-[#061636] p-4 shadow-[0_18px_40px_-20px_rgba(6,22,54,0.65)] sm:p-6">
              <WorldMap />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs font-medium text-sky-100/80">
                <span className="inline-flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#f2d084]" />
                  Americas Hub
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#60a5fa]" />
                  Europe Hub
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#34d399]" />
                  Asia-Pacific Hub
                </span>
              </div>
            </div>
          </Reveal>

          {/* stacked info cards */}
          <div className="flex flex-col gap-4">
            <Reveal delay={80}>
              <InfoCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="#0043FE" strokeWidth="1.8" />
                    <path
                      d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10A15.3 15.3 0 018 12 15.3 15.3 0 0112 2z"
                      stroke="#0043FE"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
                title="Global Platform"
              >
                Serving learners worldwide with no geographic limits — access
                every course from any country, any device.
              </InfoCard>
            </Reveal>

            <Reveal delay={160}>
              <div className="card p-6">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F0FF] text-[#0043FE]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="#0043FE" strokeWidth="1.8" />
                    <path
                      d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01"
                      stroke="#0043FE"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-[#102A56]">Social Media</h3>
                <p className="mt-1 mb-4 text-sm text-[#5B6B86]">
                  Follow us for updates, tips, and new course announcements.
                </p>
                <div className="flex gap-3">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E6F0FF] text-[#0043FE] transition hover:bg-[#0043FE] hover:text-white"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <InfoCard
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
                      stroke="#0043FE"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="9" cy="7" r="4" stroke="#0043FE" strokeWidth="1.8" />
                    <path
                      d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
                      stroke="#0043FE"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
                title="Partnerships"
              >
                Interested in partnering with us?{" "}
                <a
                  href="mailto:partnerships@nexora.com"
                  className="font-semibold text-[#0043FE] hover:underline"
                >
                  partnerships@nexora.com
                </a>
              </InfoCard>
            </Reveal>
          </div>
        </div>

        {/* ── FAQ strip ── */}
        <Reveal delay={100}>
          <div className="mt-16 rounded-[1rem] border border-[#dce4f2] bg-[#F4F6FA] p-8 shadow-[0_2px_12px_rgb(16_42_86/0.07)]">
            <div className="mb-6">
              <span className="badge mb-2">FAQ</span>
              <h3 className="text-xl font-extrabold text-[#102A56]">
                Frequently Asked Questions
              </h3>
            </div>
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem
                key={item.q}
                question={item.q}
                answer={item.a}
                open={openFaq === i}
                onToggle={() => toggleFaq(i)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}