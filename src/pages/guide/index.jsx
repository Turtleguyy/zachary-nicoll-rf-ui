import { guide, steps } from "../../data/guide";
import { Step } from "./Step";
import { IconAttendees } from "../../components/ui/Icons";

export function Guide() {
  return (
    <>
      <div className="page-intro">
        <h2 className="page-intro__title">{guide.title}</h2>
        <p className="page-intro__description">{guide.description}</p>
      </div>

      <section className="accordion">
        <article className="accordion__section">
          <header className="accordion__trigger">
            <IconAttendees className="accordion__trigger-icon" />
            <h3 className="accordion__trigger-label">Attendee</h3>
          </header>

          <div className="accordion__content steps">
            {steps.map((step) => (
              <Step key={step.id} {...step} />
            ))}
          </div>
        </article>
      </section>
    </>
  );
}
