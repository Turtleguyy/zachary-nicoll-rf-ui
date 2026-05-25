import { Card } from "./Card";

export function Step({ title, variant, items = [], actions = [] }) {
  const cardVariant = variant === "cards" ? "icon" : "column";

  return (
    <section className="step">
      <h3 className="step__title">{title}</h3>

      <div className={`step__content step__content--${variant}`}>
        {items.map((item) => (
          <Card key={item.id} {...item} variant={cardVariant} />
        ))}

        {actions.map((action) => (
          <Card key={action.id} {...action} variant="action" />
        ))}
      </div>
    </section>
  );
}
