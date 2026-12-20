import Button from "./Button";
import { SearchIcon } from "../../icons/index";


export default function EmptyState({
  icon,
  title = "No results found",
  description = "Try changing your search terms or removing filters to see more courses.",
  actionLabel,
  onAction,
  to,
  className = "",
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`mx-auto flex w-full max-w-xl flex-col items-center rounded-card border-2 border-dashed border-line bg-white px-6 py-14 text-center ${className}`}
    >
      <span className="grid size-20 place-items-center rounded-full bg-sky text-primary ring-8 ring-sky/50">
        {icon ?? <SearchIcon size={36} />}
      </span>

      <h3 className="mt-6 text-xl md:text-2xl">{title}</h3>

      <p className="mt-3 max-w-md leading-8 text-muted">{description}</p>

      {actionLabel && (onAction || to) && (
        <Button
          className="mt-7"
          variant="soft"
          to={to}
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}