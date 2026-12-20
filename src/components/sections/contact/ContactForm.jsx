import { useState, useId } from "react";
import Reveal from "../../common/Reveal";
import { MailIcon, ClockIcon } from "../../../icons/index";

/* ─────────────────────────────────────────
   Validation helpers
───────────────────────────────────────── */
const RULES = {
  name: (v) => {
    if (!v.trim()) return "Full name is required.";
    if (v.trim().length < 2) return "Name must be at least 2 characters.";
    return "";
  },
  email: (v) => {
    if (!v.trim()) return "Email address is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()))
      return "Please enter a valid email address.";
    return "";
  },
  subject: (v) => (!v ? "Please select a subject." : ""),
  message: (v) => {
    if (!v.trim()) return "Message is required.";
    if (v.trim().length < 20) return "Message must be at least 20 characters.";
    return "";
  },
};

function validate(fields) {
  return Object.fromEntries(
    Object.entries(RULES).map(([k, fn]) => [k, fn(fields[k])])
  );
}

function hasErrors(errs) {
  return Object.values(errs).some(Boolean);
}

/* ─────────────────────────────────────────
   Sub-components
───────────────────────────────────────── */
const SUBJECTS = [
  "General Inquiry",
  "Course Support",
  "Partnership",
  "Technical Issue",
  "Other",
];

const INFO = [
  {
    Icon: MailIcon,
    label: "Email",
    value: "info@nexora.com",
    href: "mailto:info@nexora.com",
  },
  {
    Icon: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.5a19.79 19.79 0 01-3-8.63A2 2 0 012.03 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
          stroke="#0043FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        />
      </svg>
    ),
    label: "Phone",
    value: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
  {
    Icon: ClockIcon,
    label: "Response Time",
    value: "Within 24 hours",
    href: null,
  },
];

/* individual field wrapper */
function Field({ id, label, required, error, touched, children }) {
  const isError = touched && error;
  const isOk = touched && !error;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-[#102A56]">
        {label}
        {required && <span className="ml-1 text-[#0043FE]" aria-hidden>*</span>}
      </label>
      {children}
      {/* error message */}
      <div
        role="alert"
        aria-live="polite"
        className="flex items-center gap-1.5 text-xs font-medium transition-all duration-200"
        style={{
          minHeight: "1.1rem",
          color: isError ? "#e5484d" : "transparent",
          opacity: isError ? 1 : 0,
          transform: isError ? "translateY(0)" : "translateY(-4px)",
        }}
      >
        {isError && (
          <>
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden>
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 5v3.5M8 11h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {error}
          </>
        )}
      </div>
    </div>
  );
}

/* base input classes with state variants */
function inputCls(touched, error) {
  const base =
    "w-full rounded-[0.75rem] border bg-white px-4 py-3 text-[#102A56] text-sm transition-all duration-200 placeholder:text-[#5b6b86]/60 focus:outline-none focus:ring-2";
  if (!touched) return `${base} border-[#dce4f2] hover:border-[#0043FE]/40 focus:border-[#0043FE] focus:ring-[#0043FE]/15`;
  if (error)   return `${base} border-[#e5484d] bg-[#fff5f5] focus:border-[#e5484d] focus:ring-[#e5484d]/15`;
  return        `${base} border-[#12a150] bg-[#f0fdf4] focus:border-[#12a150] focus:ring-[#12a150]/15`;
}

/* character counter */
function CharCount({ value, max }) {
  const pct = value.length / max;
  const color = pct > 0.9 ? "#e5484d" : pct > 0.7 ? "#f59e0b" : "#5B6B86";
  return (
    <span className="text-right text-[11px] font-medium" style={{ color }}>
      {value.length} / {max}
    </span>
  );
}

/* success screen */
function SuccessScreen({ onReset }) {
  return (
    <div className="flex flex-col items-center gap-6 py-16 text-center">
      {/* animated checkmark */}
      <div className="nx-check-wrap" aria-hidden>
        <style>{`
          .nx-check-wrap{
            width:80px;height:80px;
            border-radius:50%;
            background:linear-gradient(135deg,#12a150,#16a34a);
            display:grid;place-items:center;
            box-shadow:0 12px 32px -8px rgba(18,161,80,0.5);
            animation:nx-check-pop .5s cubic-bezier(0.34,1.56,0.64,1) both;
          }
          @keyframes nx-check-pop{
            from{transform:scale(0);opacity:0;}
            to  {transform:scale(1);opacity:1;}
          }
          .nx-check-path{
            stroke-dasharray:40;
            stroke-dashoffset:40;
            animation:nx-check-draw .4s ease .3s forwards;
          }
          @keyframes nx-check-draw{
            to{stroke-dashoffset:0;}
          }
        `}</style>
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
          <path className="nx-check-path" d="M8 20L16 28L30 12"
            stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <div>
        <h3 className="text-2xl font-extrabold text-[#102A56]">Message Sent!</h3>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5B6B86]">
          Thank you for reaching out. Our team will get back to you within 24 hours.
        </p>
      </div>

      <button
        onClick={onReset}
        className="inline-flex items-center gap-2 rounded-full border-2 border-[#0043FE]/25 bg-[#E6F0FF] px-6 py-2.5 text-sm font-bold text-[#0043FE] transition hover:border-[#0043FE] hover:bg-[#0043FE] hover:text-white"
      >
        Send another message
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────
   Main component
───────────────────────────────────────── */
const EMPTY = { name: "", email: "", subject: "", message: "" };
const MSG_MAX = 600;

export default function ContactForm() {
  const uid = useId();
  const [fields, setFields]   = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);
  const [submitErr, setSubmitErr] = useState(false);

  /* live-validate a field on blur */
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));
    setErrors((p) => ({ ...p, [name]: RULES[name]?.(value) ?? "" }));
  };

  /* update field + re-validate if already touched */
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > MSG_MAX) return;
    setFields((p) => ({ ...p, [name]: value }));
    if (touched[name]) {
      setErrors((p) => ({ ...p, [name]: RULES[name]?.(value) ?? "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    /* touch all fields */
    const allTouched = Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true]));
    setTouched(allTouched);
    const errs = validate(fields);
    setErrors(errs);
    if (hasErrors(errs)) {
      setSubmitErr(true);
      /* focus first errored field */
      const first = Object.keys(errs).find((k) => errs[k]);
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setSubmitErr(false);
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  const handleReset = () => { setFields(EMPTY); setTouched({}); setErrors({}); setSent(false); setSubmitErr(false); };

  /* progress: how many of the 4 required fields are valid */
  const progress = Object.keys(RULES).filter((k) => !RULES[k](fields[k])).length;
  const progressPct = Math.round((progress / 4) * 100);

  return (
    <section id="contact-form" className="bg-[#F4F6FA] py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[360px_1fr] xl:gap-16 lg:items-start">

          {/* ══════════════════════════
              LEFT — sticky info panel
          ══════════════════════════ */}
          <div className="lg:sticky lg:top-28 flex flex-col gap-6">

            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F0FF] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0043FE]">
                Get in Touch
              </span>
              <h2 className="mt-3 text-[clamp(24px,3vw,36px)] font-extrabold leading-tight text-[#102A56]">
                Send us a message
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5B6B86]">
                Fill out the form and we'll be in touch as soon as possible.
              </p>
            </Reveal>

            {/* info cards */}
            <div className="flex flex-col gap-3">
              {INFO.map(({ Icon, label, value, href }, i) => (
                <Reveal key={label} delay={i * 70}>
                  <div className="flex items-center gap-4 rounded-[1rem] border border-[#dce4f2] bg-white px-5 py-4 shadow-[0_2px_12px_rgb(16_42_86/0.06)] transition hover:border-[#0043FE]/30 hover:shadow-[0_4px_20px_rgb(0_67_254/0.1)]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#E6F0FF] text-[#0043FE]">
                      <Icon size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B86]">{label}</p>
                      {href ? (
                        <a href={href} className="mt-0.5 block truncate font-bold text-[#102A56] transition hover:text-[#0043FE]">
                          {value}
                        </a>
                      ) : (
                        <p className="mt-0.5 font-bold text-[#102A56]">{value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* form completion progress */}
            <Reveal delay={240}>
              <div className="rounded-[1rem] border border-[#dce4f2] bg-white p-5 shadow-[0_2px_12px_rgb(16_42_86/0.06)]">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5B6B86]">Form completion</span>
                  <span className="text-xs font-extrabold text-[#0043FE]">{progressPct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#E6F0FF]">
                  <div
                    className="h-full rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${progressPct}%`,
                      background: progressPct === 100
                        ? "linear-gradient(90deg,#12a150,#16a34a)"
                        : "linear-gradient(90deg,#0043FE,#60a5fa)",
                    }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-[#5B6B86]">
                  {progress === 4 ? "✓ All fields complete — ready to send!" : `${4 - progress} required field${4 - progress > 1 ? "s" : ""} remaining`}
                </p>
              </div>
            </Reveal>

            {/* quote */}
            <Reveal delay={300}>
              <div className="rounded-[1rem] border border-[#0043FE]/20 bg-[#E6F0FF] px-6 py-5">
                <p className="text-sm leading-relaxed text-[#102A56]">
                  <span className="mr-1 text-[#0043FE] text-lg font-black">"</span>
                  Every great learning journey starts with a single question. We're here to answer yours.
                  <span className="ml-1 text-[#0043FE] text-lg font-black">"</span>
                </p>
                <p className="mt-3 text-xs font-bold text-[#0043FE]">— The Nexora Team</p>
              </div>
            </Reveal>
          </div>

          {/* ══════════════════════════
              RIGHT — form card
          ══════════════════════════ */}
          <Reveal delay={80}>
            <div className="rounded-[1.25rem] border border-[#dce4f2] bg-white p-6 shadow-[0_4px_24px_rgb(16_42_86/0.08)] sm:p-8 md:p-10">

              {sent ? (
                <SuccessScreen onReset={handleReset} />
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Contact form">

                  {/* submit-level error banner */}
                  {submitErr && (
                    <div
                      role="alert"
                      className="mb-6 flex items-start gap-3 rounded-xl border border-[#e5484d]/30 bg-[#fff5f5] px-4 py-3 text-sm text-[#e5484d]"
                    >
                      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" className="mt-0.5 shrink-0" aria-hidden>
                        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M10 6v4.5M10 13h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      <span>Please fix the errors below before submitting.</span>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">

                    {/* Full Name */}
                    <Field
                      id={`${uid}-name`}
                      label="Full Name"
                      required
                      error={errors.name}
                      touched={touched.name}
                    >
                      <div className="relative">
                        <input
                          id={`${uid}-name`}
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Jane Smith"
                          value={fields.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-required
                          aria-invalid={touched.name && !!errors.name}
                          aria-describedby={touched.name && errors.name ? `${uid}-name-err` : undefined}
                          className={inputCls(touched.name, errors.name)}
                        />
                        {touched.name && !errors.name && (
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#12a150]" aria-hidden>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </span>
                        )}
                      </div>
                    </Field>

                    {/* Email */}
                    <Field
                      id={`${uid}-email`}
                      label="Email Address"
                      required
                      error={errors.email}
                      touched={touched.email}
                    >
                      <div className="relative">
                        <input
                          id={`${uid}-email`}
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={fields.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-required
                          aria-invalid={touched.email && !!errors.email}
                          className={inputCls(touched.email, errors.email)}
                        />
                        {touched.email && !errors.email && (
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#12a150]" aria-hidden>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </span>
                        )}
                      </div>
                    </Field>

                    {/* Subject */}
                    <div className="sm:col-span-2">
                      <Field
                        id={`${uid}-subject`}
                        label="Subject"
                        required
                        error={errors.subject}
                        touched={touched.subject}
                      >
                        <div className="relative">
                          <select
                            id={`${uid}-subject`}
                            name="subject"
                            value={fields.subject}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-required
                            aria-invalid={touched.subject && !!errors.subject}
                            className={inputCls(touched.subject, errors.subject) + " cursor-pointer appearance-none pr-10"}
                          >
                            <option value="">Select a subject…</option>
                            {SUBJECTS.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          {/* custom chevron */}
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#5B6B86]" aria-hidden>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </span>
                        </div>
                      </Field>
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <Field
                        id={`${uid}-message`}
                        label="Message"
                        required
                        error={errors.message}
                        touched={touched.message}
                      >
                        <textarea
                          id={`${uid}-message`}
                          name="message"
                          rows={5}
                          placeholder="Tell us how we can help…"
                          value={fields.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-required
                          aria-invalid={touched.message && !!errors.message}
                          className={inputCls(touched.message, errors.message) + " resize-none"}
                        />
                        <div className="flex items-center justify-between">
                          <span /> {/* spacer so char count aligns right */}
                          <CharCount value={fields.message} max={MSG_MAX} />
                        </div>
                      </Field>
                    </div>
                  </div>

                  {/* Privacy note */}
                  <p className="mt-4 text-[11px] leading-relaxed text-[#5B6B86]">
                    By submitting this form, you agree to our{" "}
                    <a href="#" className="font-semibold text-[#0043FE] hover:underline">Privacy Policy</a>.
                    We'll never share your data with third parties.
                  </p>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative mt-6 inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#0043FE] px-8 py-4 text-sm font-extrabold text-white shadow-[0_12px_32px_-8px_rgba(0,67,254,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-8px_rgba(0,67,254,0.75)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
                  >
                    {/* shine sweep */}
                    <span
                      aria-hidden
                      className="absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                      style={{ animation: loading ? "none" : "nx-cf-shine 3.5s ease-in-out infinite" }}
                    />
                    {loading ? (
                      <>
                        <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <MailIcon size={16} />
                        <span className="relative">Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        @keyframes nx-cf-shine {
          0%,70%,100%{ transform:skewX(-12deg) translateX(-150%); }
          40%        { transform:skewX(-12deg) translateX(400%); }
        }
      `}</style>
    </section>
  );
}
