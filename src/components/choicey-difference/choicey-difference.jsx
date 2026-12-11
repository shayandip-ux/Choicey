import differenceOne from "../../assets/choicey-difference-1.png";
import differenceTwo from "../../assets/choicey-difference-2.png";
import differenceThree from "../../assets/choicey-difference-3.png";
import differenceFour from "../../assets/choicey-difference-4.png";
import differenceFive from "../../assets/choicey-difference-5.png";
import "./choicey-difference.css";
// import sliderShape from "../../assets/slider-shape-1.webp";

const steps = [
  {
    number: "1",
    image: differenceOne,
    title: (
      <>
        Tell Us What
        <br />
        You Need
      </>
    ),
    description: "Answer a few quick questions about your situation.",
  },
  {
    number: "2",
    image: differenceTwo,
    title: (
      <>
        We Compare
        <br />
        The Market
        <br />
        (Properly)
      </>
    ),
    description: "Our expert brokers check your options across multiple health funds – not just one.",
  },
  {
    number: "3",
    image: differenceThree,
    title: (
      <>
        Speak To a
        <br />
        Real Expert
      </>
    ),
    description: "You're not speaking to a call centre – you're speaking to an experienced health insurance broker who knows this inside out.",
  },
  {
    number: "4",
    image: differenceFour,
    title: (
      <>
        Honest Advice,
        <br />
        Always
      </>
    ),
    description: "If your current policy is great – we'll tell you. No pressure. No upsell.",
  },
  {
    number: "5",
    image: differenceFive,
    title: (
      <>
        Switch (Only If
        <br />
        It Makes Sense)
      </>
    ),
    description: "If there's a better deal, we'll handle the switch. If not, you stay where you are knowing you've got the best deal.",
  },
];

function ChoiceyDifference() {
  return (
    <section className="choicey-difference" id="choicey-difference">
      <div className="choicey-difference__container">
        {/* Section Heading */}
        <div className="choicey-difference__header">
          <div className="choicey-difference__badge">
            <span className="choicey-difference__badge-icon">✦</span>
            OUR APPROACH
          </div>

          <h2>
            The <span>Choicey</span> Difference
          </h2>

          <p>
            A simple, supportive process that helps you find the right health cover
            <br className="desktop-break" />
            with expert guidance, genuine advice and no pressure.
          </p>

          <div className="choicey-difference__decoration choicey-difference__decoration--left">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="choicey-difference__decoration choicey-difference__decoration--right">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        {/* Five Process Cards */}
        <div className="choicey-difference__steps">
          {steps.map((step, index) => (
            <article className={`choicey-difference__step choicey-difference__step--${index + 1}`} key={step.number}>
              {/* Number */}
              <div className="choicey-difference__number">{step.number}</div>

              {/* Image Placeholder */}
              <div className="choicey-difference__image">
                <img src={step.image} alt={`Choicey process - ${step.number}`} loading="lazy" />
              </div>

              {/* Card Content */}
              <div className="choicey-difference__card">
                <h3>{step.title}</h3>

                <span className="choicey-difference__line"></span>

                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      {/* <img className="banner-shape" src={sliderShape} alt="" aria-hidden="true" /> */}
    </section>
  );
}

export default ChoiceyDifference;
