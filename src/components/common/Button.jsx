import { Link } from "react-router-dom";


const BASE =
  "group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-bold " +
  "transition-all duration-300 ease-out active:scale-95 " +
  "disabled:pointer-events-none disabled:opacity-50 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2";

const SIZES = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-[15px]",
  lg: "px-8 py-4 text-lg",
};

const VARIANTS = {
  primary:
    "bg-gradient-to-l from-[#0043FE] to-[#102A56] text-white " +
    "shadow-[0_10px_25px_-10px_rgba(0,67,254,0.8)] hover:-translate-y-0.5 " +
    "hover:shadow-[0_16px_30px_-12px_rgba(0,67,254,0.9)] focus-visible:outline-[#0043FE]",
  outline:
    "border-2 border-[#0043FE] bg-transparent text-[#0043FE] " +
    "hover:-translate-y-0.5 hover:bg-[#0043FE] hover:text-white focus-visible:outline-[#0043FE]",
  soft:
    "bg-[#E6F0FF] text-[#0043FE] hover:-translate-y-0.5 hover:bg-[#0043FE] hover:text-white " +
    "focus-visible:outline-[#0043FE]",
  light:
    "bg-white text-[#0043FE] shadow-[0_10px_25px_-12px_rgba(16,42,86,0.45)] " +
    "hover:-translate-y-0.5 hover:bg-[#E6F0FF] focus-visible:outline-white",
  ghost:
    "bg-transparent text-[#102A56] hover:bg-[#E6F0FF] hover:text-[#0043FE] focus-visible:outline-[#0043FE]",
};

function Shine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-white/30 transition-transform duration-700 ease-out group-hover:translate-x-[450%]"
    />
  );
}
// for loading state
function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
  );
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  loading = false,
  fullWidth = false,
  to,
  href,
  type = "button",
  className = "",
  disabled,
  ...rest
}) {
  const classes = [
    BASE,
    SIZES[size] ?? SIZES.md,
    VARIANTS[variant] ?? VARIANTS.primary,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {variant === "primary" && <Shine />}
      {loading && <Spinner />}
      <span className="relative">{children}</span>
      {icon && !loading && (
        <span
          className={`relative grid place-items-center transition-transform duration-300 group-hover:-translate-x-1 ${
            variant === "primary" ? "size-6 rounded-full bg-white/20" : ""
          }`}
        >
          {icon}
        </span>
      )}
    </>
  );

// internal link
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

// external link
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  );
}