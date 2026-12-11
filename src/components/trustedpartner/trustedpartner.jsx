import "./trustedpartner.css";
import logo1 from "../../assets/logo-1.png";
import logo2 from "../../assets/logo-2.png";
import logo3 from "../../assets/logo-3.png";
import logo4 from "../../assets/logo-4.jpg";
import logo5 from "../../assets/logo-5.png";
import logo6 from "../../assets/logo-6.webp";
import logo7 from "../../assets/logo-7.png";
import logo8 from "../../assets/logo-8.png";
import logo9 from "../../assets/logo-9.png";
import logo10 from "../../assets/logo-10.png";
import logo11 from "../../assets/logo-11.webp";
import logo12 from "../../assets/logo-12.png";
// import sliderShape from "../../assets/slider-shape-1.webp";

const partners = [
  {
    name: "AHM",
    image: logo1,
  },
  {
    name: "Australian Seniors",
    image: logo2,
  },
  {
    name: "Real Insurance",
    image: logo3,
  },
  {
    name: "Aia",
    image: logo4,
  },
  {
    name: "Bupa",
    image: logo5,
  },
  {
    name: "See u",
    image: logo6,
  },
  {
    name: "Hci",
    image: logo7,
  },
  {
    name: "nib",
    image: logo8,
  },
  {
    name: "Hif",
    image: logo9,
  },
  {
    name: "Hcf",
    image: logo10,
  },
  {
    name: "Hbf",
    image: logo11,
  },
  {
    name: "Hunter Health",
    image: logo12,
  },
];

// Duplicate logos for seamless animation
const duplicatedPartners = [...partners, ...partners];

function PartnerCard({ partner }) {
  return (
    <div className="partner-card">
      <img src={partner.image} alt={partner.name} loading="lazy" />
    </div>
  );
}

function PartnerMarquee({ reverse = false }) {
  return (
    <div className="partner-marquee">
      <div className={`partner-track ${reverse ? "partner-track-reverse" : ""}`}>
        {/* First set */}
        <div className="partner-group">
          {duplicatedPartners.map((partner, index) => (
            <PartnerCard key={`first-${index}`} partner={partner} />
          ))}
        </div>

        {/* Duplicate set for seamless looping */}
        <div className="partner-group" aria-hidden="true">
          {duplicatedPartners.map((partner, index) => (
            <PartnerCard key={`second-${index}`} partner={partner} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TrustedPartner() {
  return (
    <section className="trusted-partner">
      {/* HEADING SECTION */}
      <div className="trusted-heading">
        <div className="trusted-label">
          <span className="label-line"></span>

          <span className="label-text">TRUSTED HEALTH FUND PARTNERS</span>

          <span className="label-line"></span>
        </div>

        <h2 className="trusted-title">Proudly supported by our trusted health fund partners</h2>

        <p className="trusted-description">Explore health cover options from a range of established Australian health funds.</p>
      </div>

      {/* PARTNER SLIDING SECTION */}
      <div className="trusted-slider">
        {/* ROW ONE */}
        <PartnerMarquee />

        {/* ROW TWO - OPPOSITE DIRECTION */}
        <PartnerMarquee reverse />
      </div>
      {/* <img className="banner-shape" src={sliderShape} alt="" aria-hidden="true" /> */}
    </section>
  );
}

export default TrustedPartner;
