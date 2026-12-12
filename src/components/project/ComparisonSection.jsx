// Import component styles
import "./ComparisonSection.css";

import quoteFrame from "../../assets/images/shared/long-quote-frame.svg";
import smallQuoteFrame from "../../assets/images/shared/small-quote-frame.svg";

function ComparisonSection({
  title,
  description,
  before,
  after,
  feedback = [],
  changes = [],
  quote,
  imageSize = "normal",
  project,
}) {
  return (
    <section
      className={`comparison-section comparison-section--${imageSize} ${
        project ? `comparison-section--${project}` : ""
      }`.trim()}
    >
      <div className="comparison-section__header">
        <h2>{title}</h2>

        {description && (
          <h3 className="comparison-section__description">{description}</h3>
        )}
      </div>

      {quote && (
        <blockquote className="comparison-section__quote">
          <picture className="comparison-section__quote-frame">
            <source media="(max-width: 720px)" srcSet={smallQuoteFrame} />

            <img
              className="comparison-section__quote-frame"
              src={quoteFrame}
              alt=""
              aria-hidden="true"
            />
          </picture>

          <p className="comparison-section__quote-text">{quote}</p>
        </blockquote>
      )}

      {/* Two cards: feedback with the before screen, changes with the after screen */}
      <div className="comparison-section__cards">
        <article className="comparison-section__card">
          <div className="comparison-section__text">
            <h3>Feedback</h3>

            <ul>
              {feedback.map((item) => (
                <li key={item}>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </div>

          <figure className="comparison-section__figure">
            <p className="fed-h3">Before</p>

            <img
              className="comparison-section__image"
              src={before.src}
              alt={before.alt}
            />
          </figure>
        </article>

        <article className="comparison-section__card">
          <div className="comparison-section__text">
            <h3>Changes made</h3>

            <ul>
              {changes.map((item) => (
                <li key={item}>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </div>

          <figure className="comparison-section__figure">
            <p className="fed-h3">After</p>

            <img
              className="comparison-section__image"
              src={after.src}
              alt={after.alt}
            />
          </figure>
        </article>
      </div>
    </section>
  );
}

export default ComparisonSection;
