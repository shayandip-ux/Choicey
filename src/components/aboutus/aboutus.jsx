import "./aboutus.css";

function AboutUs() {
  return (
    <section className="about-us">
      <div className="about-container">
        {/* =================================
            LEFT CONTENT
        ================================= */}

        <div className="about-content">
          <span className="about-label">About Us</span>

          <h2 className="about-title">Find the Right Health Cover for Your Family</h2>

          <p className="about-description">Health insurance doesn't have to be complicated. At Choicey, our experienced brokers help you compare health funds, understand your options and find cover that suits your needs and budget. Get personalised advice with no pressure and no obligation.</p>

          {/* FEATURE CARDS */}

          <div className="about-features">
            {/* FEATURE 1 */}
            <div className="about-feature feature-orange">
              <div className="feature-icon">
                <img src="src/assets/customer-service.svg"></img>
              </div>

              <strong>Best Support</strong>
            </div>

            {/* FEATURE 2 */}
            <div className="about-feature feature-blue">
              <div className="feature-icon">
                <img src="src/assets/agent.svg"></img>
              </div>

              <strong>Expert Agent</strong>
            </div>

            {/* FEATURE 3 */}
            <div className="about-feature feature-orange">
              <div className="feature-icon">
                <img src="src/assets/world.svg"></img>
              </div>

              <strong>Best In World</strong>
            </div>
          </div>

          {/* BUTTON */}

          {/* <a href="#about-more" className="about-button">
            Read More
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a> */}
        </div>

        {/* =================================
            RIGHT IMAGE COLLAGE
        ================================= */}

        <div className="about-visual">
          {/* IMAGE 1 - TOP LEFT */}

          <div className="about-image image-one">
            <img src="src/assets/Happy-Family.png"></img>
          </div>

          {/* IMAGE 2 - TOP RIGHT */}

          <div className="about-image image-two">
            <img src="src/assets/Friendly-Advisor.png"></img>
          </div>

          {/* IMAGE 3 - BOTTOM RIGHT */}

          <div className="about-image image-three">
            <img src="src/assets/Smile-Couple.png"></img>
          </div>

          {/* EXPERIENCE BADGE */}

          <div className="experience-badge">
            <strong>30+</strong>

            <span>Years Experience</span>
          </div>

          {/* DECORATIVE SHAPE */}

          <div className="about-decoration">
            <img src="src/assets/about-2-shape.webp"></img>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
