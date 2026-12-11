import callIcon from "../../assets/call.png";
import logo from "../../assets/choicey-logo.webp";
import "./navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar__brand" href="/" aria-label="Choicey home">
        <img className="navbar__logo" src={logo} alt="Choicey" />
      </a>

      <div className="navbar__actions">
        <div className="navbar__contact">
          <span className="navbar__phone-icon" aria-hidden="true">
            <img src={callIcon} alt="" />
          </span>
          <span className="navbar__contact-copy">
            <span>Call us for service</span>
            <strong>1300 264 938</strong>
          </span>
        </div>

        <a className="navbar__cta" href="#contact">
          <span>Get a Quote</span>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M5 15 15 5M6 5h9v9" />
          </svg>
        </a>
      </div>
    </header>
  );
}

export default Navbar;
