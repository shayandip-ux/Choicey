import Breadcrumb from "../../components/breadcrumb/Breadcrumb.jsx";
import Footer from "../../components/footer/footer.jsx";
import Navbar from "../../components/navbar/navbar.jsx";
import QuizForm from "../../components/quiz-form/quiz-form.jsx";
import ScrollReveal from "../../components/scrollreveal/scrollreveal.jsx";
import Testimonial from "../../components/testimonial/testimonial.jsx";

function QuizPage({ isLoading }) {
  return (
    <>
      <Navbar />
      <Breadcrumb />
      <QuizForm />
      <ScrollReveal enabled={!isLoading}>
        <Testimonial />
      </ScrollReveal>
      <ScrollReveal enabled={!isLoading}>
        <Footer />
      </ScrollReveal>
    </>
  );
}

export default QuizPage;
