import { CardIcon } from "../../components/ui/Icons";

export function Card({
  title,
  description,
  icon,
  variant = "default",
  className = "",
  children,
  ...props
}) {
  const classes = ["card", `card--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={classes} {...props}>
      <header className="card__header">
        {icon && (
          <div className="card__icon">
            <CardIcon name={icon} className="card__icon-svg" />
          </div>
        )}
        {title && <h4 className="card__title">{title}</h4>}
      </header>
      {description && <p className="card__description">{description}</p>}
      {children}
    </article>
  );
}
