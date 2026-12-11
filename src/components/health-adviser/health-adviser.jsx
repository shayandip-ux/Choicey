import supportCenter from "../../assets/support-center-fingertips.gif";
import "./health-adviser.css";

function HealthAdviser() {
  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect your form submission API here.
    console.log("Health adviser form submitted");
  };

  return (
    <section className="health-adviser" id="health-adviser">
      {/* Background Image Placeholder */}
      <div className="health-adviser__background"></div>

      <div className="health-adviser__container">
        <div className="health-adviser__layout">
          {/* =====================================
              LEFT SIDE - HEADING & IMAGE
          ====================================== */}

          <div className="health-adviser__left">
            <div className="health-adviser__intro">
              <h2>
                Speak with a<span> health adviser</span>
              </h2>

              <p>Have questions about your health cover? Our friendly advisers are here to help you find the right option for you and your family.</p>
            </div>

            {/* Illustration Image Placeholder */}

            <div className="health-adviser__illustration">
              <img src={supportCenter} alt="Choicey Health Adviser" className="health-adviser__illustration-img" />
            </div>
          </div>

          {/* =====================================
              CENTER - CONTACT FORM
          ====================================== */}

          <div className="health-adviser__form-wrapper">
            <form className="health-adviser__form" onSubmit={handleSubmit}>
              {/* Health Fund */}

              <div className="health-adviser__field">
                <select name="healthFund" defaultValue="" required>
                  <option value="" disabled>
                    Select Your Health Fund
                  </option>

                  <option value="bupa">Bupa</option>
                  <option value="medibank">Medibank</option>
                  <option value="ahm">ahm</option>
                  <option value="hcf">HCF</option>
                  <option value="nib">nib</option>
                  <option value="other">Other</option>
                  <option value="not-sure">Not Sure</option>
                </select>

                <span className="health-adviser__select-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>

              {/* Name Fields */}

              <div className="health-adviser__field-row">
                <div className="health-adviser__field">
                  <input type="text" name="firstName" placeholder="Name" required />
                </div>

                <div className="health-adviser__field">
                  <input type="text" name="surname" placeholder="Surname" required />
                </div>
              </div>

              {/* Email */}

              <div className="health-adviser__field">
                <input type="email" name="email" placeholder="Email" required />
              </div>

              {/* Phone */}

              <div className="health-adviser__field">
                <input type="tel" name="phone" placeholder="Phone Number" required />
              </div>

              {/* Message */}

              <div className="health-adviser__field">
                <textarea name="message" placeholder="Message" rows="5" required></textarea>
              </div>

              {/* reCAPTCHA Notice */}

              <p className="health-adviser__recaptcha">This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.</p>

              {/* Submit */}

              <button type="submit" className="health-adviser__submit">
                <span>Submit</span>

                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
          </div>

          {/* =====================================
              RIGHT SIDE - CONTACT INFORMATION
          ====================================== */}

          <div className="health-adviser__contact">
            {/* Call Us */}

            <div className="health-adviser__contact-card health-adviser__contact-card--green">
              <div className="health-adviser__contact-icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6.6 10.8C8.1 13.8 10.2 15.9 13.2 17.4L15.5 15.1C15.8 14.8 16.2 14.7 16.6 14.9C17.8 15.3 19.1 15.5 20.5 15.5C21.1 15.5 21.5 15.9 21.5 16.5V20.5C21.5 21.1 21.1 21.5 20.5 21.5C10.6 21.5 2.5 13.4 2.5 3.5C2.5 2.9 2.9 2.5 3.5 2.5H7.5C8.1 2.5 8.5 2.9 8.5 3.5C8.5 4.9 8.7 6.2 9.1 7.4C9.2 7.8 9.1 8.2 8.8 8.5L6.6 10.8Z" fill="currentColor" />
                </svg>
              </div>

              <div className="health-adviser__contact-content">
                <h3>Call us</h3>

                <a href="tel:1300264938">1300 264 938</a>
              </div>
            </div>

            {/* Open Hours */}

            <div className="health-adviser__contact-card health-adviser__contact-card--peach">
              <div className="health-adviser__contact-icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" />

                  <path d="M12 7V12L15.5 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <div className="health-adviser__contact-content">
                <h3>Open hours</h3>

                <div className="health-adviser__hours">
                  <p>
                    Monday–Thursday: <strong>9am – 6pm</strong>
                  </p>

                  <p>
                    Friday: <strong>9am – 5pm</strong>
                  </p>

                  <p>
                    Saturday and Sunday: <strong>Closed</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HealthAdviser;
