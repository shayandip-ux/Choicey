import { useState } from "react";
import faqImage from "../../assets/health-insurance-faq.gif";
import "./faq.css";

const faqs = [
  {
    question: "What is Choicey?",
    answer: "Choicey helps Australians compare health insurance and find cover that suits their needs. We make it easier to understand your options, compare policies, and choose health cover that fits your lifestyle and budget.",
  },
  {
    question: "Is Choicey's service free?",
    answer: "Yes! Our health insurance comparison service is completely free for you. You can explore different health insurance options, compare benefits, and get expert guidance without paying anything.",
  },
  {
    question: "Do I need to switch providers?",
    answer: "Not at all. You don't have to switch providers. Our experts will help you compare your existing policy with other available options. If your current policy already meets your needs, we'll let you know.",
  },
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq" id="faq">
      <div className="faq__container">
        {/* SECTION HEADING */}
        <div className="faq__top">
          <div className="faq__badge">
            <span className="faq__badge-dot"></span>
            GOT QUESTIONS?
          </div>

          <h2 className="faq__main-title">
            <span>Frequently Asked</span> Questions
          </h2>

          <p className="faq__subtitle">f you can't find an answer for a question you have, please feel free to Email Us</p>
        </div>

        {/* MAIN CONTENT */}
        <div className="faq__content">
          {/* RIGHT SIDE - FAQ ACCORDION */}
          <div className="faq__list">
            <div className="faq__list-heading">
              <span>POPULAR QUESTIONS</span>

              <span className="faq__question-count">{String(faqs.length).padStart(2, "0")} QUESTIONS</span>
            </div>

            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <article className={`faq__item ${isOpen ? "faq__item--open" : ""}`} key={faq.question}>
                  <button className="faq__question" type="button" aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} onClick={() => setOpenIndex(isOpen ? -1 : index)}>
                    <span className="faq__number">{String(index + 1).padStart(2, "0")}</span>

                    <span className="faq__question-text">{faq.question}</span>

                    <span className="faq__toggle" aria-hidden="true">
                      <span></span>
                      <span></span>
                    </span>
                  </button>

                  <div className="faq__answer-wrapper" id={`faq-answer-${index}`} aria-hidden={!isOpen}>
                    <div className="faq__answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}

            <div className="faq__bottom-note">
              <span className="faq__bottom-dot"></span>
              Can't find what you're looking for?
              <a href="mailto:info@choicey.com.au">Ask us anything →</a>
            </div>
          </div>
          {/* LEFT SIDE - IMAGE PLACEHOLDER */}
          <div className="faq__left">
            <div className="faq__image-placeholder">
              {/* Replace this placeholder with your image */}
              {/* <div className="faq__placeholder-content">
                <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="7" y="10" width="50" height="44" rx="5" stroke="currentColor" strokeWidth="2" />

                  <circle cx="22" cy="25" r="5" stroke="currentColor" strokeWidth="2" />

                  <path d="M8 45L23 32L33 41L42 34L56 47" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

                <span>Add Your FAQ Image Here</span>

                <small>Replace this placeholder with your Choicey illustration.</small>
              </div> */}
              <img src={faqImage} alt="" />
            </div>

            {/* <div className="faq__image-caption">
              <span className="faq__caption-check">✓</span>
              <p>Making health insurance simple, clear and stress-free.</p>
            </div>

            <a href="mailto:info@choicey.com.au" className="faq__contact-btn">
              Still Have Questions?
              <span>Contact Our Team →</span>
            </a> */}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Faq;
