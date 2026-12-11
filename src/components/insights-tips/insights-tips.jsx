import "./insights-tips.css";
import toothIcon from "../../assets/tooth.png";
import insuranceIcon from "../../assets/insurance.png";
import familyIcon from "../../assets/family.png";
import modernDental from "../../assets/modern-dental.png";
import growingHealth from "../../assets/growing-health.png";
import gentleMaternity from "../../assets/gentle-maternity.png";

const articles = [
  {
    id: 1,
    category: "DENTAL COVER",
    icon: toothIcon,
    image: modernDental,
    title: "Understanding Extras Cover: What’s Included and Is It Worth It?",
    date: "May 23, 2025",
    description: "especially extras cover. Extras cover, also known as ancillary or general treatment cover, can be a valuable addition to your",
    link: "#",
  },
  {
    id: 2,
    category: "HEALTH INSURANCE",
    icon: insuranceIcon,
    image: growingHealth,
    title: "Is Private Health Insurance a Worthwhile Investment?",
    date: "May 23, 2025",
    description: "Assessing the decision to invest in private health insurance can be a challenging undertaking, as it involves careful consideration of",
    link: "#",
  },
  {
    id: 3,
    category: "FAMILY COVER",
    icon: familyIcon,
    image: gentleMaternity,
    title: "Guide to navigating pregnancy waiting period traps",
    date: "May 21, 2025",
    description: "Managing health insurance can be especially difficult when you are preparing to start a family. It is essential to have",
    link: "#",
  },
];

function InsightsAndTips() {
  return (
    <section className="insights-section">
      <div className="insights-container">
        {/* Section Heading */}
        <div className="insights-header">
          <span className="insights-label">
            <span className="insights-label-icon">♥</span>
            HEALTH & WELLBEING
          </span>

          <h2>
            <span>Health Insurance</span> Insights & Tips
          </h2>

          <p>Expert advice, practical guides and the latest updates to help you find, compare and get more from your health insurance in Australia.</p>
        </div>

        {/* Article Cards */}
        <div className="insights-grid">
          {articles.map((article) => (
            <article className="insight-card" key={article.id}>
              {/* Article Image */}
              <div className="insight-image">
                <img src={article.image} alt={article.title} loading="lazy" />
              </div>

              {/* Article Content */}
              <div className="insight-content">
                <span className="insight-category">
                  <img className="category-icon" src={article.icon} alt="" />
                  {article.category}
                </span>

                <h3>{article.title}</h3>

                <div className="insight-date">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                  </svg>

                  <span>{article.date}</span>
                </div>

                <p className="insight-description">{article.description}</p>

                <a href={article.link} className="insight-read-more">
                  Read article
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="insights-footer">
          <a href="/blog" className="insights-view-all">
            View all articles
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export default InsightsAndTips;
