import bannerFirst from "../../assets/affectionate-elderly.png";
import bannerSecond from "../../assets/family-insurance.png";
import bannerThird from "../../assets/child-care.png";
import cartoonOne from "../../assets/cartoon-1.png";
import cartoonTwo from "../../assets/cartoon-2.png";
import cartoonThree from "../../assets/cartoon-3.png";
import cartoonFour from "../../assets/cartoon-4.png";
import cartoonFive from "../../assets/cartoon-5.png";
import cartoonSix from "../../assets/cartoon-6.png";
import facebookIcon from "../../assets/facebook-app-symbol.png";
import tiktokIcon from "../../assets/tik-tok.png";
import instagramIcon from "../../assets/instagram.png";
import customerOne from "../../assets/customer-1.svg";
import customerTwo from "../../assets/customer-2.svg";
import customerThree from "../../assets/customer-3.svg";
import customerFour from "../../assets/customer-4.svg";
import googleLogo from "../../assets/google.png";
import reviewStars from "../../assets/star.png";
import "./banner.css";

function Banner({ onEntranceComplete }) {
  return (
    <section className="banner">
      <div className="banner-container">
        {/* LEFT CONTENT */}
        <div className="banner-content">
          <aside className="banner-social" aria-label="Follow us on social media">
            <span className="banner-social-label">Follow</span>
            <span className="banner-social-divider" aria-hidden="true" />
            <div className="banner-social-icons">
              <img src={facebookIcon} alt="Facebook" />
              <img src={tiktokIcon} alt="TikTok" />
              <img src={instagramIcon} alt="Instagram" />
            </div>
          </aside>

          {/* HEADING WITH INLINE IMAGE PLACEHOLDERS */}
          <div className="banner-heading">
            <div className="heading-row heading-row-one">
              <span>Cover for</span>

              <div className="heading-image heading-image-circle">
                {/* Replace with your image */}
                <img src={bannerFirst} alt="" />
              </div>

              <span>the things</span>
            </div>

            <div className="heading-row heading-row-two">
              <div className="heading-image heading-image-rectangle">
                <img src={bannerSecond} alt="" />
              </div>

              <span>that matter most</span>

              <div className="heading-image heading-image-circle">
                {/* Replace with your image */}
                <img src={bannerThird} alt="" />
              </div>
            </div>
          </div>

          {/* DESCRIPTION */}
          <p className="banner-description">We’re not a cheap call centre that spams you with calls, emails and messages. We’re a boutique team of expert brokers with over 60 years of collective experience in health insurance. Your needs aren’t one-size-fits-all — and neither is our advice. We tailor every recommendation to put choice and clarity back in your hands.</p>

          {/* BUTTONS */}
          <div className="banner-buttons">
            {/* <a href="/quiz" className="banner-btn banner-btn-primary"> */}
            <a href="#" className="banner-btn banner-btn-primary">
              Compare Now
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            <a href="#contact" className="banner-btn banner-btn-secondary">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M22 16.9v3a2 2 0 0 1-2.2 2
                  19.8 19.8 0 0 1-8.6-3.1
                  19.4 19.4 0 0 1-6-6
                  A19.8 19.8 0 0 1 2.1 4.2
                  2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7
                  c.1 1.2.4 2.3.8 3.4
                  a2 2 0 0 1-.5 2.1L8.1 10.5
                  a16 16 0 0 0 6 6l1.3-1.3
                  a2 2 0 0 1 2.1-.5
                  c1.1.4 2.2.7 3.4.8
                  a2 2 0 0 1 1.1 1.4Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Schedule a Call
            </a>
          </div>

          <div className="banner-trust">
            <div className="trust-proof">
              <div className="trust-avatar-stack" aria-hidden="true">
                <img className="trust-avatar-placeholder" src={customerOne} alt="" />
                <img className="trust-avatar-placeholder" src={customerTwo} alt="" />
                <img className="trust-avatar-placeholder" src={customerThree} alt="" />
                <img className="trust-avatar-placeholder" src={customerFour} alt="" />
              </div>

              <div className="trust-proof-copy">
                <strong>Trusted by 125k+</strong>
                <span>Satisfied Customers</span>
              </div>

              <span className="trust-proof-divider" aria-hidden="true" />

              <div className="trust-google-review">
                <span className="trust-google-name">
                  {/* <span className="trust-google-mark" aria-hidden="true">
                    G
                  </span> */}

                  <img src={googleLogo} className="w-25" alt="Google" />
                </span>
                <span className="trust-google-stars" role="img" aria-label="5-star Google reviews">
                  <img src={reviewStars} className="w-[100px]" alt="5 stars" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="banner-visual" aria-hidden="true">
          <div className="cartoon-layer cartoon-layer--backdrop">
            <img src={cartoonFour} alt="" />
          </div>
          <div className="cartoon-layer cartoon-layer--umbrella">
            <img src={cartoonFive} alt="" />
          </div>
          <div className="cartoon-layer cartoon-layer--family">
            <img src={cartoonOne} alt="" />
          </div>
          <div className="cartoon-layer cartoon-layer--wheelchair">
            <img src={cartoonTwo} alt="" />
          </div>
          <div className="cartoon-layer cartoon-layer--older-couple">
            <img src={cartoonThree} alt="" />
          </div>
          <div
            className="cartoon-layer cartoon-layer--health"
            onAnimationEnd={(event) => {
              if (event.animationName === "cartoon-enter") onEntranceComplete();
            }}
          >
            <img src={cartoonSix} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
