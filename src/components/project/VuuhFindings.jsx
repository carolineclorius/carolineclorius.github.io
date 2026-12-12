import "./VuuhFindings.css";
import { getIconStyles } from "./opticalIcon";
import arrowRight from "../../assets/images/shared/arrow-right.svg";

// Same optical icon sizing as the finding cards in the other projects
function FindingIcon({ finding }) {
  if (!finding.iconBox) return <img src={finding.icon} alt="" />;

  const styles = getIconStyles(
    finding.iconBox,
    finding.iconScale,
    finding.iconSvgSize,
  );

  return (
    <span className="vuuh-findings__icon-crop" style={styles.crop}>
      <img src={finding.icon} alt="" style={styles.image} />
    </span>
  );
}

function VuuhFindings({ data, variant }) {
  return (
    <div
      className={`vuuh-findings ${
        variant === "la-seconde" ? "vuuh-findings--la-seconde" : ""
      }`}
    >
      <h2>{data.title}</h2>
      {data.description && <p>{data.description}</p>}

      {variant !== "la-seconde" && (
        <div className="vuuh-findings__stats">
          {data.stats?.map((stat, index) => (
            <div key={index} className="vuuh-findings__stat">
              {stat.icon && <img src={stat.icon} alt="" />}
              <p className="fed-h3">{stat.value}</p>
            </div>
          ))}
        </div>
      )}

      <div className="vuuh-findings__list">
        {data.items.map((finding, index) => (
          <article className="vuuh-findings__card" key={index}>
            <div className="vuuh-findings__heading">
              {finding.icon && <FindingIcon finding={finding} />}
              <h3>{finding.title}</h3>
            </div>

            {variant !== "la-seconde" && (
              <p className="vuuh-findings__priority">{finding.priority}</p>
            )}

            <div className="vuuh-findings__content">
              <div>
                <h4>Observation</h4>
                <p>{finding.observation}</p>
              </div>

              <div>
                <h4>{variant === "la-seconde" ? "Implication" : "Impact"}</h4>
                <p>
                  {variant === "la-seconde"
                    ? finding.implication
                    : finding.impact}
                </p>
              </div>
            </div>

            {finding.screenshots?.length > 0 && (
              <div className="vuuh-findings__screenshots">
                {finding.screenshots.map((group, groupIndex) => (
                  <div
                    className="vuuh-findings__screenshot-group"
                    key={groupIndex}
                  >
                    <h4 className="vuuh-findings__screenshot-title">
                      {group.title}
                    </h4>

                    <div className="vuuh-findings__screenshot-row">
                      {group.images.map((image, imageIndex) => (
                        <div
                          className="vuuh-findings__screenshot-item"
                          key={imageIndex}
                        >
                          <img
                            src={image}
                            alt={`${group.title} - step ${imageIndex + 1}`}
                            loading="lazy"
                            className="vuuh-findings__screenshot-image"
                          />

                          {variant !== "la-seconde" &&
                            imageIndex < group.images.length - 1 && (
                              <img
                                src={arrowRight}
                                alt=""
                                aria-hidden="true"
                                className="vuuh-findings__arrow"
                              />
                            )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
      {data.evaluationLink && (
        <a
          className="vuuh-findings__evaluation-link"
          href={data.evaluationLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          View full UX evaluation
        </a>
      )}
    </div>
  );
}

export default VuuhFindings;
