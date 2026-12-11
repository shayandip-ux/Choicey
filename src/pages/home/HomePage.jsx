import { useCallback, useEffect, useState } from "react";
import Navbar from "../../components/navbar/navbar.jsx";
import Banner from "../../components/banner/banner.jsx";
import TrustedPartner from "../../components/trustedpartner/trustedpartner.jsx";
import AboutUs from "../../components/aboutus/aboutus.jsx";
import CoverInsurance from "../../components/cover-insurance/cover-insurance.jsx";
import CompareHealthInsurance from "../../components/compare-health-insurance/compare-health-insurance.jsx";
import Testimonial from "../../components/testimonial/testimonial.jsx";
import InsightsAndTips from "../../components/insights-tips/insights-tips.jsx";
import ChoiceyDifference from "../../components/choicey-difference/choicey-difference.jsx";
import Faq from "../../components/faq/faq.jsx";
import HealthAdviser from "../../components/health-adviser/health-adviser.jsx";
import Footer from "../../components/footer/footer.jsx";
import ScrollReveal from "../../components/scrollreveal/scrollreveal.jsx";
import ScrollProgress from "../../components/scroll-progress/scroll-progress.jsx";

function HomePage({ isLoading }) {
  const [isBannerAnimationComplete, setIsBannerAnimationComplete] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [isTrustedPartnerAnimationComplete, setIsTrustedPartnerAnimationComplete] = useState(false);

  const handleBannerAnimationComplete = useCallback(() => {
    setIsBannerAnimationComplete(true);
  }, []);
  const handleTrustedPartnerAnimationComplete = useCallback(() => {
    setIsTrustedPartnerAnimationComplete(true);
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionPreferenceChange = (event) => {
      if (event.matches) setIsBannerAnimationComplete(true);
    };

    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => motionPreference.removeEventListener("change", handleMotionPreferenceChange);
  }, []);

  return (
    <>
      <Navbar />
      <Banner onEntranceComplete={handleBannerAnimationComplete} />
      <ScrollReveal
        enabled={!isLoading && isBannerAnimationComplete}
        onReveal={handleTrustedPartnerAnimationComplete}
      >
        <TrustedPartner />
      </ScrollReveal>
      <ScrollReveal enabled={!isLoading && isTrustedPartnerAnimationComplete}>
        <AboutUs />
      </ScrollReveal>
      <ScrollReveal enabled={!isLoading}>
        <CoverInsurance />
      </ScrollReveal>
      <ScrollReveal enabled={!isLoading}>
        <CompareHealthInsurance />
      </ScrollReveal>
      <ScrollReveal enabled={!isLoading}>
        <Testimonial />
      </ScrollReveal>
      <ScrollReveal enabled={!isLoading}>
        <InsightsAndTips />
      </ScrollReveal>
      <ScrollReveal enabled={!isLoading}>
        <ChoiceyDifference />
      </ScrollReveal>
      <ScrollReveal enabled={!isLoading}>
        <Faq />
      </ScrollReveal>
      <ScrollReveal enabled={!isLoading}>
        <HealthAdviser />
      </ScrollReveal>
      <ScrollReveal enabled={!isLoading}>
        <Footer />
      </ScrollReveal>
      <ScrollProgress />
    </>
  );
}

export default HomePage;
