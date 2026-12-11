import healthInsuranceImage from "../../assets/health-insurance-transparent.gif";
import "./compare-health-insurance.css";

function CompareHealthInsurance() {
  const benefits = ["Completely free service for you.", "Save $600 - $1,800 per year.", "Get 4 - 12 weeks free, depending on the health fund.", "Same price as going direct - We get paid by the health fund, not you.", "No waiting periods on what you're already covered for.", "Unbiased advice - We work for you, not the health funds.", "If your policy is already great, we'll tell you to keep it.", "No pushy sales calls - Just a free, expert review."];

  return (
    <section className="compare-health" id="compare">
      <div className="compare-health__container">
        {/* LEFT CONTENT */}
        <div className="compare-health__content">
          <div className="compare-health__label">
            <span className="compare-health__label-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                <path d="m3 12 9 5 9-5" />
                <path d="m3 16 9 5 9-5" />
              </svg>
            </span>
            COMPARE HEALTH INSURANCE
          </div>

          <h2 className="compare-health__title">
            Compare health insurance
            <span>with Choicey</span>
          </h2>

          <p className="compare-health__description">We believe health insurance should be simple, transparent, and tailored to you – not a confusing maze of options and sales pressure. That's why we offer a 100% free, expert review with licensed professionals who've helped thousands of Australians save money and get better cover.</p>

          {/* BENEFITS */}
          <div className="compare-health__benefits">
            {benefits.map((benefit, index) => (
              <div className="compare-health__benefit" key={index}>
                <span className="compare-health__check">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>

                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA BUTTON */}
          <a href="#get_form" className="compare-health__button">
            Compare Health Insurance
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* RIGHT IMAGE */}
        <div className="compare-health__visual">
          {/* Replace this image path with your own image */}
          <img src={healthInsuranceImage} alt="Compare health insurance with Choicey" className="compare-health__image" />
        </div>
      </div>
    </section>
  );
}

export default CompareHealthInsurance;
