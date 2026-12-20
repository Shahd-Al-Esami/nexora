/**
 * FeatureCard: icon + title + description.
 *
 * Props:
 *   Icon:        icon component (e.g. AwardIcon)
 *   title:       card title
 *   description: card description
 *
 * Example:
 *   <FeatureCard Icon={AwardIcon} title="Verified Certificates" description="..." />
 */
export default function FeatureCard({ Icon, title, description, className = "" }) {
  return (
    <article className={`card card-hover group p-6 ${className}`}>
      <span className="grid size-12 place-items-center rounded-2xl bg-sky text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
        {Icon && <Icon size={24} />}
      </span>
      <h3 className="mt-5 text-lg">{title}</h3>
      <p className="mt-2 leading-8 text-muted">{description}</p>
    </article>
  );
}