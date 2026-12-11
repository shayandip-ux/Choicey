import logo from "../../assets/choicey-logo.webp";
import groupCaring from "../../assets/group-caring.png";
import orangeShield from "../../assets/orange-shield.png";
import codeOfConduct from "../../assets/imgpsh_fullsize_anim.webp";
import "./footer.css";

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Compare Health Insurance", href: "#compare" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact Us", href: "#contact" },
];

const helpfulLinks = [
  { label: "How We Get Paid", href: "#how-we-get-paid", icon: "shield" },
  { label: "Complaints Procedures", href: "#complaints", icon: "layers" },
  { label: "Privacy Policy", href: "#privacy", icon: "document" },
  { label: "Terms and Conditions", href: "#terms", icon: "document" },
];

function FooterArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FooterLinkIcon({ type }) {
  if (type === "shield") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L21 6V11C21 16.5 17.2 20.3 12 22C6.8 20.3 3 16.5 3 11V6L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M8 12L10.5 14.5L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === "layers") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3L22 8L12 13L2 8L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M2 16L12 21L22 16" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 2H15L20 7V22H6V2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 2V8H20M9 13H16M9 17H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SocialIcon({ type }) {
  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M13.5 21V12.8h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
      </svg>
    );
  }

  if (type === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M19.2 7.1a5.5 5.5 0 0 1-3.5-3.6V3h-3.5v12.5a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .9.1V9.2a6.4 6.4 0 1 0 5.4 6.3V9.1a9 9 0 0 0 4.1 1V6.7c-.2.2-.4.3-.6.4Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <img src={groupCaring} className="group_imgdesign" alt="" />
      {/* ==================================
          MAIN FOOTER
      ================================== */}

      <div className="footer__main">
        {/* ==================================
            DISCLAIMER SECTION
        ================================== */}

        <div className="footer__disclaimer-wrapper">
          <div className="footer__disclaimer">
            {/* Left Disclaimer Image Placeholder */}

            <div className="footer__disclaimer-image">
              <img src={orangeShield} alt="Disclaimer" />
            </div>

            {/* Disclaimer Content */}

            <div className="footer__disclaimer-content">
              <h3>Disclaimer</h3>

              <p>
                Health Insurance advice is provided by Choicey Pty Ltd (ABN 22 674 550 077) and administered by the ItsMy Group (ABN 85 167 289 965). Choicey and the ItsMy Group are both signatories to the Private Health Insurance Intermediaries Code of Conduct. To view our Privacy Policy <a href="#privacy">click here</a>, to view our Complaints Procedures <a href="#complaints">click here</a>, and to view How We Get Paid <a href="#how-we-get-paid">click here</a>.
              </p>
            </div>

            {/* Right Accreditation Image Placeholder */}

            <div className="footer__accreditation">
              <img src={codeOfConduct} alt="Private Health Insurance Intermediaries Code of Conduct" />
            </div>
          </div>
        </div>

        {/* Main Background Image Placeholder */}

        <div className="footer__main-background"></div>

        {/* Decorative Top Wave */}

        <div className="footer__wave footer__wave--top"></div>

        <div className="footer__container">
          <div className="footer__main-content">
            {/* BRAND COLUMN */}

            <div className="footer__brand">
              <a href="/" className="footer__logo" aria-label="Choicey home">
                <img src={logo} alt="Choicey" />
              </a>

              <p>Compare health insurance, find the right cover, and make a more confident choice.</p>

              <span className="footer__brand-line"></span>
            </div>

            {/* QUICK LINKS */}

            <div className="footer__column">
              <h3>Quick Links</h3>

              <nav aria-label="Quick Links">
                {quickLinks.map((link) => (
                  <a href={link.href} key={link.label}>
                    <span className="footer__link-arrow">
                      <FooterArrow />
                    </span>

                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* HELPFUL LINKS */}

            <div className="footer__column">
              <h3>Helpful Links</h3>

              <nav aria-label="Helpful Links">
                {helpfulLinks.map((link) => (
                  <a href={link.href} key={link.label}>
                    <span className="footer__help-icon">
                      <FooterLinkIcon type={link.icon} />
                    </span>

                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* CONTACT COLUMN */}

            <div className="footer__contact">
              <h3>Get in Touch</h3>

              <a href="tel:1300264938" className="footer__contact-item">
                <span className="footer__contact-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M6.6 10.8C8.1 13.8 10.2 15.9 13.2 17.4L15.5 15.1C15.8 14.8 16.2 14.7 16.6 14.9C17.8 15.3 19.1 15.5 20.5 15.5C21.1 15.5 21.5 15.9 21.5 16.5V20.5C21.5 21.1 21.1 21.5 20.5 21.5C10.6 21.5 2.5 13.4 2.5 3.5C2.5 2.9 2.9 2.5 3.5 2.5H7.5C8.1 2.5 8.5 2.9 8.5 3.5C8.5 4.9 8.7 6.2 9.1 7.4C9.2 7.8 9.1 8.2 8.8 8.5L6.6 10.8Z" />
                  </svg>
                </span>

                <span>1300 264 938</span>
              </a>

              <a href="mailto:info@choicey.com.au" className="footer__contact-item">
                <span className="footer__contact-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                    <path d="M3 6L12 13L21 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>

                <span>info@choicey.com.au</span>
              </a>

              {/* Social Links */}

              <div className="footer__socials">
                <a href="#" aria-label="Facebook">
                  <SocialIcon type="facebook" />
                </a>

                <a href="#" aria-label="TikTok">
                  <SocialIcon type="tiktok" />
                </a>

                <a href="#" aria-label="Instagram">
                  <SocialIcon type="instagram" />
                </a>
              </div>
            </div>
          </div>

          {/* BOTTOM FOOTER */}

          <div className="footer__bottom">
            <p>© Choicey Pty Ltd {new Date().getFullYear()}. All rights reserved.</p>

            <div className="footer__bottom-links">
              <a href="#privacy">Privacy Policy</a>

              <span></span>

              <a href="#terms">Terms &amp; Conditions</a>
            </div>
          </div>
        </div>

        {/* Decorative Bottom Wave */}

        <div className="footer__wave footer__wave--bottom"></div>
      </div>
    </footer>
  );
}

export default Footer;
