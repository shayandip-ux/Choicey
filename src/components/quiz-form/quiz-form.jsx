import React, { useEffect, useRef, useState } from "react";
import quizMyselfImage from "../../assets/quiz-myself.png";
import quizPartnerImage from "../../assets/quiz-partner.png";
import quizFamilyImage from "../../assets/quiz-family.png";
import quizSingleParentImage from "../../assets/quiz-single-parent.png";
import quizHospitalShieldImage from "../../assets/quiz-hospital-shield.png";
import quizFlastVectorImage from "../../assets/quiz-flast-vector.png";
import quizExtrasImage from "../../assets/quiz-extras.png";
import quizPregnancyImage from "../../assets/quiz-pregnancy.png";
import quizJointReplacementsImage from "../../assets/quiz-joint-replacements.png";
import quizCataractsImage from "../../assets/quiz-cataracts.png";
import quizDialysisImage from "../../assets/quiz-dialysis.png";
import quizWeightLossSurgeryImage from "../../assets/quiz-weight-loss-surgery.png";
import quizHeartImage from "../../assets/quiz-heart.png";
import quizPsychiatricInHospitalImage from "../../assets/quiz-psychiatric-in-hospital.png";
import quizNoneOfTheseImage from "../../assets/quiz-none-of-these.png";
import quizGeneralDentalImage from "../../assets/quiz-general-dental.png";
import quizMajorDentalImage from "../../assets/quiz-major-dental.png";
import quizOpticalImage from "../../assets/quiz-optical.png";
import quizPhysiotherapyImage from "../../assets/quiz-physiotherapy.png";
import quizChiropracticImage from "../../assets/quiz-chiropractic.png";
import quizMassageImage from "../../assets/quiz-massage.png";
import quizPodiatryImage from "../../assets/quiz-podiatry.png";
import quizOtherImage from "../../assets/quiz-other.png";
import quizGreenCheckmarkImage from "../../assets/quiz-green-checkmark.png";
import quizHandheldImage from "../../assets/quiz-handheld.png";
import newActImage from "../../assets/new-act.png";
import newSouthWalesImage from "../../assets/new-south-wales.png";
import newVictoriaImage from "../../assets/new-victoria.png";
import newQueenslandImage from "../../assets/new-queensland.png";
import newSouthAustraliaImage from "../../assets/new-south-australia.png";
import newWesternAustraliaImage from "../../assets/new-western-australia.png";
import newTasmaniaImage from "../../assets/new-tasmania.png";
import newNorthernTerritoryImage from "../../assets/new-northern-territory.png";
import "./quiz-form.css";

/* =====================================
   QUIZ QUESTIONS
===================================== */

const quizSteps = [
  {
    id: "cover",
    title: "Who do you want to cover?",
    description: "Estimated time to complete: 60 seconds",
    type: "single",
    autoAdvance: true,
    options: [
      { label: "Myself", image: quizMyselfImage },
      { label: "My partner and I", image: quizPartnerImage },
      { label: "My family", image: quizFamilyImage },
      { label: "Single parent family", image: quizSingleParentImage },
    ],
  },
  {
    id: "coverType",
    title: "What type of cover do you need?",
    type: "single",
    autoAdvance: true,
    options: [
      { label: "Hospital + Extras", image: quizHospitalShieldImage },
      { label: "Hospital only", image: quizFlastVectorImage },
      { label: "Extras only", image: quizExtrasImage },
    ],
  },
  {
    id: "hospitalCover",
    title: "Do you need any of the following covered in a private hospital?",
    description: "These specific categories often require a top level of hospital cover, which is the most costly.",
    type: "multiple",
    options: [
      { label: "Pregnancy", image: quizPregnancyImage },
      { label: "Joint Replacements", image: quizJointReplacementsImage },
      { label: "Cataracts", image: quizCataractsImage },
      { label: "Dialysis", image: quizDialysisImage },
      { label: "Weight Loss Surgery", image: quizWeightLossSurgeryImage },
      { label: "Heart", image: quizHeartImage },
      { label: "Psychiatric In-Hospital", image: quizPsychiatricInHospitalImage },
      { label: "None of these", image: quizNoneOfTheseImage, none: true },
    ],
  },
  {
    id: "extras",
    title: "Which extras do you require cover for?",
    type: "multiple",
    options: [
      { label: "General Dental", image: quizGeneralDentalImage },
      { label: "Major Dental", image: quizMajorDentalImage },
      { label: "Optical", image: quizOpticalImage },
      { label: "Physiotherapy", image: quizPhysiotherapyImage },
      { label: "Chiropractic", image: quizChiropracticImage },
      { label: "Massage", image: quizMassageImage },
      { label: "Podiatry", image: quizPodiatryImage },
      { label: "Other", image: quizOtherImage },
    ],
  },
  {
    id: "hasHealthCover",
    title: "Do you currently have health cover?",
    type: "single",
    autoAdvance: true,
    options: [
      { label: "Yes", image: quizGreenCheckmarkImage },
      { label: "No", image: quizHandheldImage },
    ],
  },
  {
    id: "healthFund",
    title: "Which health fund are you with?",
    type: "select",
    options: ["Bupa", "Medibank", "HCF", "HBF", "nib", "Australian Unity", "GMHBA", "ahm", "Frank Health Insurance", "Teachers Health", "Defence Health", "Other"],
  },
  {
    id: "monthlyPayment",
    title: "How much do you pay per month?",
    type: "select",
    options: ["Less than $100", "$100 to $199", "$200 to $299", "$300 to $399", "$400 to $499", "$500 or more", "Not sure"],
  },
  {
    id: "state",
    title: "Which state do you live in?",
    type: "single",
    autoAdvance: true,
    options: [
      { label: "ACT", image: newActImage },
      { label: "New South Wales", image: newSouthWalesImage },
      { label: "Victoria", image: newVictoriaImage },
      { label: "Queensland", image: newQueenslandImage },
      { label: "South Australia", image: newSouthAustraliaImage },
      { label: "Western Australia", image: newWesternAustraliaImage },
      { label: "Tasmania", image: newTasmaniaImage },
      { label: "Northern Territory", image: newNorthernTerritoryImage },
    ],
  },
];

/* =====================================
   INITIAL ANSWERS
===================================== */

const initialAnswers = {
  cover: "",
  coverType: "",
  hospitalCover: [],
  extras: [],
  hasHealthCover: "",
  healthFund: "",
  monthlyPayment: "",
  state: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  age: "",
};

/* =====================================
   MAIN COMPONENT
===================================== */

export default function QuizForm({ onSendOtp, onVerifyOtp, onSubmit }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers);
  const [errors, setErrors] = useState({});

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const [otpError, setOtpError] = useState("");
  const [otpMessage, setOtpMessage] = useState("");

  // NEW: OTP delivery status
  const [otpDeliveryMessage, setOtpDeliveryMessage] = useState("");

  const [resendSeconds, setResendSeconds] = useState(30);

  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  const [isCompleted, setIsCompleted] = useState(false);

  const otpRefs = useRef([]);

  /* =====================================
     STEP CONDITIONS
  ===================================== */

  const isDetailsStep = currentStep === quizSteps.length;
  const isOtpStep = currentStep === quizSteps.length + 1;

  const totalSteps = quizSteps.length + 1;

  const progress = isOtpStep ? 100 : Math.round(((currentStep + 1) / totalSteps) * 100);

  /* =====================================
     OTP COUNTDOWN
  ===================================== */

  useEffect(() => {
    if (resendSeconds <= 0 || !isOtpStep) return;

    const timer = setTimeout(() => {
      setResendSeconds((seconds) => seconds - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendSeconds, isOtpStep]);

  /* =====================================
     UPDATE ANSWERS
  ===================================== */

  const updateAnswer = (key, value) => {
    setAnswers((previous) => ({
      ...previous,
      [key]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [key]: "",
    }));
  };

  /* =====================================
     SCROLL TO TOP
  ===================================== */

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =====================================
     NEXT QUESTION
  ===================================== */

  const goToNextStep = () => {
    setErrors({});

    setCurrentStep((step) => Math.min(step + 1, quizSteps.length));

    scrollToTop();
  };

  /* =====================================
     PREVIOUS QUESTION
  ===================================== */

  const goBack = () => {
    if (isOtpStep) {
      setCurrentStep(quizSteps.length);
    } else {
      setCurrentStep((step) => Math.max(step - 1, 0));
    }

    setErrors({});
    setOtpError("");
    setOtpMessage("");

    scrollToTop();
  };

  /* =====================================
     OPTION CLICK HANDLER
  ===================================== */

  const handleOptionClick = (option) => {
    const step = quizSteps[currentStep];
    const key = step.id;

    // MULTIPLE SELECTION
    if (step.type === "multiple") {
      const selected = answers[key] || [];

      let updated;

      if (option.none) {
        updated = selected.includes(option.label) ? [] : [option.label];
      } else {
        const withoutNone = selected.filter((item) => item !== "None of these");

        updated = withoutNone.includes(option.label) ? withoutNone.filter((item) => item !== option.label) : [...withoutNone, option.label];
      }

      updateAnswer(key, updated);
      return;
    }

    // SINGLE SELECTION
    updateAnswer(key, option.label);

    if (step.autoAdvance) {
      setTimeout(() => {
        setCurrentStep((previous) => {
          if (previous !== currentStep) return previous;

          return Math.min(previous + 1, quizSteps.length);
        });
      }, 300);
    }
  };

  /* =====================================
     VALIDATE PERSONAL DETAILS
  ===================================== */

  const validateDetails = () => {
    const newErrors = {};

    if (!answers.firstName.trim()) {
      newErrors.firstName = "Please enter your first name.";
    }

    if (!answers.lastName.trim()) {
      newErrors.lastName = "Please enter your last name.";
    }

    if (!answers.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = answers.phone.replace(/\D/g, "");

    if (!phoneDigits) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^04\d{8}$/.test(phoneDigits)) {
      newErrors.phone = "Enter a valid Australian mobile number (04XXXXXXXX).";
    }

    if (!answers.age) {
      newErrors.age = "Please enter your age.";
    } else if (!/^\d+$/.test(answers.age) || Number(answers.age) < 18 || Number(answers.age) > 120) {
      newErrors.age = "Please enter a valid age.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /* =====================================
     DETAILS → VERIFICATION SCREEN
  ===================================== */

  const handleDetailsNext = async () => {
    if (!validateDetails()) return;

    setIsSendingOtp(true);

    setOtpError("");
    setOtpMessage("");
    setOtpDeliveryMessage("");

    let otpSent = false;

    try {
      // Only call the OTP service if one is provided.
      if (onSendOtp) {
        await onSendOtp({
          phone: answers.phone,
          countryCode: "+61",
          answers,
        });

        otpSent = true;
      }
    } catch (error) {
      console.error("OTP sending failed:", error);
    }

    // IMPORTANT:
    // Always open the verification screen,
    // even when the OTP service is unavailable.

    setOtp(["", "", "", "", "", ""]);
    setResendSeconds(30);

    setOtpDeliveryMessage(otpSent ? "A verification code has been sent to your phone." : "Phone verification service is not connected yet. The verification screen is available in preview mode.");

    setCurrentStep(quizSteps.length + 1);

    setIsSendingOtp(false);

    scrollToTop();

    setTimeout(() => {
      otpRefs.current[0]?.focus();
    }, 400);
  };

  /* =====================================
     OTP INPUT CHANGE
  ===================================== */

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    setOtp((previous) => {
      const updated = [...previous];
      updated[index] = digit;
      return updated;
    });

    setOtpError("");
    setOtpMessage("");

    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  /* =====================================
     OTP KEYBOARD NAVIGATION
  ===================================== */

  const handleOtpKeyDown = (index, event) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  /* =====================================
     OTP PASTE
  ===================================== */

  const handleOtpPaste = (event) => {
    event.preventDefault();

    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);

    if (!pasted) return;

    const updated = ["", "", "", "", "", ""];

    pasted.split("").forEach((digit, index) => {
      updated[index] = digit;
    });

    setOtp(updated);

    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  /* =====================================
     RESEND OTP
  ===================================== */

  const handleResendOtp = async () => {
    if (resendSeconds > 0 || isSendingOtp) return;

    setOtpError("");
    setOtpMessage("");

    if (!onSendOtp) {
      setOtpError("OTP service is not connected yet. Resending will be available after API integration.");
      return;
    }

    setIsSendingOtp(true);

    try {
      await onSendOtp({
        phone: answers.phone,
        countryCode: "+61",
        answers,
      });

      setOtp(["", "", "", "", "", ""]);
      setResendSeconds(30);

      setOtpDeliveryMessage("A new verification code has been sent.");

      otpRefs.current[0]?.focus();
    } catch (error) {
      setOtpError(error?.message || "Unable to resend OTP.");
    } finally {
      setIsSendingOtp(false);
    }
  };

  /* =====================================
     VERIFY OTP
  ===================================== */

  const handleOtpSubmit = async (event) => {
    event.preventDefault();

    const code = otp.join("");

    if (code.length !== 6) {
      setOtpError("Please enter all 6 digits.");
      return;
    }

    // Local preview mode: do not pretend verification succeeded.
    if (!onVerifyOtp) {
      setOtpError("Phone verification is not connected yet. Please connect your OTP API to verify this number.");
      return;
    }

    setIsVerifyingOtp(true);
    setOtpError("");
    setOtpMessage("");

    try {
      const result = await onVerifyOtp({
        phone: answers.phone,
        countryCode: "+61",
        otp: code,
        answers,
      });

      if (result === false || result?.success === false) {
        throw new Error(result?.message || "Invalid verification code.");
      }

      if (onSubmit) {
        await onSubmit(answers);
      }

      setIsCompleted(true);

      setOtpMessage("Your phone number has been verified successfully.");
    } catch (error) {
      setOtpError(error?.message || "Verification failed. Please try again.");
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  /* =====================================
     PROGRESS BAR
  ===================================== */

  const renderProgress = () => (
    <div className="quiz-progress">
      <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />

      <span className="quiz-progress-text">{progress}%</span>
    </div>
  );

  /* =====================================
     OPTION QUESTION
  ===================================== */

  const renderOptionStep = (step) => {
    const selectedAnswer = answers[step.id];

    const hasSelection = step.type === "multiple" ? Array.isArray(selectedAnswer) && selectedAnswer.length > 0 : Boolean(selectedAnswer);

    return (
      <>
        <div className="quiz-heading">
          <h1>{step.title}</h1>

          {step.description && <p>{step.description}</p>}
        </div>

        <div className={`quiz-options ${step.options.length === 3 ? "quiz-options-three" : ""}`}>
          {step.options.map((option) => {
            const selected = step.type === "multiple" ? (answers[step.id] || []).includes(option.label) : answers[step.id] === option.label;

            return (
              <button type="button" key={option.label} className={`quiz-option ${selected ? "selected" : ""}`} onClick={() => handleOptionClick(option)} aria-pressed={selected}>
                <div className="quiz-option-image">
                  <img
                    src={option.image}
                    alt={option.label}
                    onError={(event) => {
                      event.currentTarget.style.visibility = "hidden";
                    }}
                  />
                </div>

                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        {step.type === "multiple" && <p className="quiz-multi-note">Select all that apply.</p>}

        <div className="quiz-navigation">
          {currentStep > 0 && (
            <button type="button" className="quiz-nav-btn" onClick={goBack} aria-label="Previous question">
              ←
            </button>
          )}

          {hasSelection && (step.type !== "single" || !step.autoAdvance) && (
            <button type="button" className="quiz-nav-btn quiz-next-btn" onClick={goToNextStep} aria-label="Next question">
              →
            </button>
          )}
        </div>
      </>
    );
  };

  /* =====================================
     DROPDOWN QUESTION
  ===================================== */

  const renderSelectStep = (step) => (
    <>
      <div className="quiz-heading">
        <h1>{step.title}</h1>
      </div>

      <div className="quiz-select-wrapper">
        <select className="quiz-select" value={answers[step.id]} onChange={(event) => updateAnswer(step.id, event.target.value)}>
          <option value="">Select an option</option>

          {step.options.map((option) => (
            <option key={option} value={option.trim()}>
              {option.trim()}
            </option>
          ))}
        </select>
      </div>

      <div className="quiz-navigation">
        <button type="button" className="quiz-nav-btn" onClick={goBack} aria-label="Previous question">
          ←
        </button>

        {answers[step.id] && (
          <button type="button" className="quiz-nav-btn quiz-next-btn" onClick={goToNextStep} aria-label="Next question">
            →
          </button>
        )}
      </div>
    </>
  );

  /* =====================================
     PERSONAL DETAILS FORM
  ===================================== */

  const renderDetailsStep = () => (
    <>
      <div className="quiz-heading">
        <h1>Your Details</h1>
      </div>

      <div className="quiz-details">
        <div className="quiz-details-grid">
          <div className="quiz-field">
            <input type="text" placeholder="First Name" value={answers.firstName} onChange={(event) => updateAnswer("firstName", event.target.value)} />

            {errors.firstName && <p className="quiz-error">{errors.firstName}</p>}
          </div>

          <div className="quiz-field">
            <input type="text" placeholder="Last Name" value={answers.lastName} onChange={(event) => updateAnswer("lastName", event.target.value)} />

            {errors.lastName && <p className="quiz-error">{errors.lastName}</p>}
          </div>

          <div className="quiz-field">
            <input type="email" placeholder="Email" value={answers.email} onChange={(event) => updateAnswer("email", event.target.value)} />

            {errors.email && <p className="quiz-error">{errors.email}</p>}
          </div>

          <div className="quiz-field quiz-phone-field">
            <div className="quiz-country-code">
              <span aria-hidden="true">🇦🇺</span>
              <span>+61</span>
              <span className="quiz-country-arrow">▾</span>
            </div>

            <input type="tel" placeholder="Phone Number" inputMode="numeric" maxLength={10} value={answers.phone} onChange={(event) => updateAnswer("phone", event.target.value.replace(/\D/g, "").slice(0, 10))} />

            {errors.phone && <p className="quiz-error">{errors.phone}</p>}
          </div>

          <div className="quiz-field quiz-age-field">
            <input type="number" placeholder="Age" min="18" max="120" value={answers.age} onChange={(event) => updateAnswer("age", event.target.value)} />

            {errors.age && <p className="quiz-error">{errors.age}</p>}
          </div>
        </div>
      </div>

      <div className="quiz-navigation">
        <button type="button" className="quiz-nav-btn" onClick={goBack} aria-label="Previous question">
          ←
        </button>

        <button type="button" className="quiz-nav-btn quiz-next-btn" onClick={handleDetailsNext} disabled={isSendingOtp} aria-label="Continue to phone verification">
          {isSendingOtp ? "..." : "→"}
        </button>
      </div>
    </>
  );

  /* =====================================
     PHONE VERIFICATION SCREEN
  ===================================== */

  const renderOtpStep = () => (
    <div className="quiz-otp-screen">
      <div className="quiz-otp-heading">
        <h1>Verify Your Phone</h1>

        <p>
          We have sent a verification code to your phone.
          <br />
          Please enter it below.
        </p>

        {otpDeliveryMessage && <p className="quiz-otp-delivery-message">{otpDeliveryMessage}</p>}
      </div>

      {isCompleted ? (
        <div className="quiz-completed">
          <h2>Verification Successful!</h2>
          <p>Your details have been submitted successfully.</p>
        </div>
      ) : (
        <form className="quiz-otp-form" onSubmit={handleOtpSubmit}>
          <div className="quiz-otp-inputs">
            {otp.map((digit, index) => (
              <input key={index} ref={(element) => (otpRefs.current[index] = element)} type="text" inputMode="numeric" autoComplete={index === 0 ? "one-time-code" : "off"} maxLength={1} value={digit} onChange={(event) => handleOtpChange(index, event.target.value)} onKeyDown={(event) => handleOtpKeyDown(index, event)} onPaste={index === 0 ? handleOtpPaste : undefined} aria-label={`OTP digit ${index + 1}`} />
            ))}
          </div>

          {otpError && <p className="quiz-error quiz-otp-error">{otpError}</p>}

          {otpMessage && <p className="quiz-otp-success">{otpMessage}</p>}

          <div className="quiz-otp-actions">
            <button type="button" className="quiz-nav-btn" onClick={goBack} aria-label="Back to details">
              ←
            </button>

            <button type="button" className="quiz-otp-resend" onClick={handleResendOtp} disabled={resendSeconds > 0 || isSendingOtp}>
              {isSendingOtp ? "Sending..." : resendSeconds > 0 ? `Resend OTP (${resendSeconds}s)` : "Resend OTP"}
            </button>

            <button type="submit" className="quiz-otp-submit" disabled={isVerifyingOtp}>
              {isVerifyingOtp ? "Verifying..." : "Submit"}
            </button>
          </div>
        </form>
      )}
    </div>
  );

  /* =====================================
     MAIN RENDER
  ===================================== */

  return (
    <section className="quiz-section">
      <div className="quiz-container">
        {renderProgress()}

        <div className={`quiz-content ${isOtpStep ? "quiz-content-otp" : ""}`}>{isOtpStep ? renderOtpStep() : isDetailsStep ? renderDetailsStep() : quizSteps[currentStep].type === "select" ? renderSelectStep(quizSteps[currentStep]) : renderOptionStep(quizSteps[currentStep])}</div>
      </div>
    </section>
  );
}
