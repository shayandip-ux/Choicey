import { useCallback, useEffect, useRef, useState } from "react";
import customerOne from "../../assets/customer-1.svg";
import customerTwo from "../../assets/customer-2.svg";
import customerThree from "../../assets/customer-3.svg";
import customerFour from "../../assets/customer-4.svg";
import doctorImage from "../../assets/friendly-doctor-transparent.gif";
import googleLogo from "../../assets/google.png";
import "./testimonial.css";

const reviews = [
  {
    id: 1,
    name: "Matthew Parker",
    location: "Sydney, NSW",
    avatar: "MP",
    image: customerOne,
    date: "2 weeks ago",
    review: "I'm so glad I switched to Choicey. The team explained everything clearly and helped me find a great policy.",
  },
  {
    id: 2,
    name: "Jane Paul",
    location: "Melbourne, VIC",
    avatar: "JP",
    image: customerTwo,
    date: "3 weeks ago",
    review: "Choicey made it so easy to compare and choose the right health cover for my family.",
  },
  {
    id: 3,
    name: "Dot Sharp",
    location: "Brisbane, QLD",
    avatar: "DS",
    image: customerThree,
    date: "1 month ago",
    review: "The process was simple and stress-free. I got excellent cover at a better price.",
  },
  {
    id: 4,
    name: "Kylie Petteit",
    location: "Perth, WA",
    avatar: "KP",
    image: customerFour,
    date: "1 month ago",
    review: "Everyone was friendly, informative and helpful. I would definitely recommend Choicey.",
  },
  {
    id: 5,
    name: "Michael Brown",
    location: "Adelaide, SA",
    avatar: "MB",
    image: customerTwo,
    date: "2 months ago",
    review: "The team helped me understand my options and find health insurance that suited my needs.",
  },
];

function GoogleLogo() {
  return (
    <span className="testimonial__google-logo" aria-label="Google">
      <span>G</span>
    </span>
  );
}

function getSliderMetrics(slider) {
  const card = slider.querySelector(".testimonial__card");

  if (!card) return null;

  const gap = Number.parseFloat(window.getComputedStyle(slider).columnGap) || 0;
  const step = card.getBoundingClientRect().width + gap;

  if (!step) return null;

  const maxIndex = Math.max(0, Math.round((slider.scrollWidth - slider.clientWidth) / step));

  return { step, maxIndex };
}

function Testimonial() {
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(reviews.length);

  const handleScroll = useCallback(() => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const metrics = getSliderMetrics(slider);

    if (!metrics) return;

    setSlideCount(metrics.maxIndex + 1);
    setActiveIndex(Math.min(Math.round(slider.scrollLeft / metrics.step), metrics.maxIndex));
  }, []);

  const goToSlide = (index) => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const metrics = getSliderMetrics(slider);

    if (!metrics) return;

    const nextIndex = Math.max(0, Math.min(index, metrics.maxIndex));
    slider.scrollTo({
      left: nextIndex * metrics.step,
      behavior: "smooth",
    });

    setActiveIndex(nextIndex);
  };

  const scrollSlider = (direction) => {
    const nextIndex = (activeIndex + direction + slideCount) % slideCount;
    goToSlide(nextIndex);
  };

  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider) return undefined;

    handleScroll();
    window.addEventListener("resize", handleScroll);

    const intervalId = window.setInterval(() => {
      const metrics = getSliderMetrics(slider);

      if (!metrics) return;

      const currentIndex = Math.min(Math.round(slider.scrollLeft / metrics.step), metrics.maxIndex);
      const nextIndex = currentIndex >= metrics.maxIndex ? 0 : currentIndex + 1;

      slider.scrollTo({
        left: nextIndex * metrics.step,
        behavior: "smooth",
      });
      setActiveIndex(nextIndex);
    }, 5000);

    return () => {
      window.removeEventListener("resize", handleScroll);
      window.clearInterval(intervalId);
    };
  }, [handleScroll]);

  return (
    <section className="testimonial" id="testimonials">
      <div className="testimonial__container">
        {/* Header */}
        <div className="testimonial__header">
          {/* Doctor Image Placeholder */}
          <div className="testimonial__illustration">
            {/* <div className="testimonial__illustration-placeholder">
              <span>Doctor Illustration</span>
              <small>Add your image here</small>
            </div> */}
            <img src={doctorImage} alt="" />
          </div>

          <div className="testimonial__heading-content">
            <span className="testimonial__label">
              <span className="testimonial__label-icon">✦</span>
              Customer Testimonials
            </span>

            <h2 className="testimonial__title">
              Why Australians <span>Trust Choicey</span>
            </h2>

            <p className="testimonial__description">Real stories from real Australians who've found better health cover for themselves and their families.</p>

            {/* Google Rating */}
            <div className="testimonial__rating">
              {/* <GoogleLogo />

              <strong>EXCELLENT</strong> */}
              <img src={googleLogo} alt="Google" />
              <div className="testimonial__stars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>

              <span className="testimonial__rating-divider"></span>

              <p>
                Based on <strong>358 reviews</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Slider */}
        <div className="testimonial__slider-wrapper">
          <button type="button" className="testimonial__arrow testimonial__arrow--prev" onClick={() => scrollSlider(-1)} aria-label="Previous reviews">
            &#10094;
          </button>

          <div className="testimonial__slider" ref={sliderRef} onScroll={handleScroll}>
            {reviews.map((review) => (
              <article className="testimonial__card" key={review.id}>
                {/* Review Header */}
                <div className="testimonial__card-header">
                  <div className="testimonial__avatar">{review.image ? <img src={review.image} alt={review.name} /> : review.avatar}</div>

                  <div className="testimonial__user-info">
                    <h3>{review.name}</h3>
                    <span>{review.location}</span>
                  </div>

                  <div className="testimonial__google-small">
                    <GoogleLogo />
                  </div>
                </div>

                {/* Review Date */}
                <span className="testimonial__date">{review.date}</span>

                {/* Stars */}
                <div className="testimonial__card-stars">★★★★★</div>

                {/* Review Content */}
                <div className="testimonial__review">
                  <span className="testimonial__quote">“</span>
                  <p>{review.review}</p>
                </div>
              </article>
            ))}
          </div>

          <button type="button" className="testimonial__arrow testimonial__arrow--next" onClick={() => scrollSlider(1)} aria-label="Next reviews">
            &#10095;
          </button>
        </div>

        {/* Pagination */}
        <div className="testimonial__pagination">
          {Array.from({ length: slideCount }, (_, index) => (
            <button type="button" key={index} className={`testimonial__dot ${activeIndex === index ? "active" : ""}`} onClick={() => goToSlide(index)} aria-label={`Go to slide ${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
