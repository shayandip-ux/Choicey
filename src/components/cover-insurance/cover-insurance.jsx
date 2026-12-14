import coverSingle from "../../assets/cover-single.png";
import coverCouple from "../../assets/cover-couple.png";
import coverFamily from "../../assets/cover-family.png";
import coverSingleParent from "../../assets/cover-single-parent.png";
import "./cover-insurance.css";

const coverOptions = [
  {
    id: "Myself",
    title: "Myself",
    image: coverSingle,
    description: "Flexible, affordable cover for your individual health needs.",
    features: ["Hospital & extras options", "Preventive care benefits", "A range of leading health funds"],
    theme: "mint",
  },
  {
    id: "My partner and I",
    title: "My partner and I",
    image: coverCouple,
    description: "Comprehensive cover for you and your partner.",
    features: ["Shared hospital & extras cover", "Better value with combined cover", "Options from major health funds"],
    theme: "peach",
  },
  {
    id: "My family",
    title: "My family",
    image: coverFamily,
    description: "Complete cover to keep your whole family healthier and protected.",
    features: ["Cover for you, your partner and kids", "Hospital, extras & dental options", "Family-friendly health fund choices"],
    theme: "blue",
  },
  {
    id: "Single parent family",
    title: "Single parent family",
    image: coverSingleParent,
    description: "Supportive, flexible cover for you and your child/children.",
    features: ["Hospital & extras cover", "Options to suit your budget", "Access to trusted health funds"],
    theme: "cream",
  },
];

function CoverInsurance() {
  return (
    <section className="cover-insurance">
      {/* BACKGROUND DECORATION */}
      <div className="cover-decoration cover-decoration-left"></div>
      <div className="cover-decoration cover-decoration-right"></div>

      <div className="cover-insurance__container">
        {/* SECTION HEADER */}
        <div className="cover-insurance__header">
          <div className="cover-insurance__badge">
            <span className="badge-icon">♡</span>
            <span>COVER OPTIONS</span>
          </div>

          <h2 className="cover-insurance__title">
            Select a <span>cover for...</span>
          </h2>

          <div className="cover-title-underline"></div>

          <p className="cover-insurance__subtitle">Choose the type of health cover that fits your life, your family and your needs.</p>
        </div>

        {/* COVER CARDS */}
        <div className="cover-insurance__grid">
          {coverOptions.map((option) => (
            <article className={`cover-card cover-card--${option.theme}`} key={option.id}>
              {/* IMAGE */}
              <div className="cover-card__image-wrapper">
                <img src={option.image} alt={`${option.title} health cover illustration`} className="cover-card__image" loading="lazy" />
              </div>

              {/* CONTENT */}
              <div className="cover-card__content">
                <h3 className="cover-card__title">{option.title}</h3>

                <p className="cover-card__description">{option.description}</p>

                {/* FEATURES */}
                <ul className="cover-card__features">
                  {option.features.map((feature, index) => (
                    <li key={index}>
                      <span className="feature-check">
                        <svg viewBox="0 0 20 20" fill="none">
                          <path d="M4 10.5L8 14L16 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* BUTTON */}
                <a href="/quiz" className="cover-card__button" aria-label={`Select ${option.title} cover`}>
                  Select Cover
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CoverInsurance;
