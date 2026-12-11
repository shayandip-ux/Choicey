import happyFamily from "../../assets/breadcum-happy-family.png";
import "./breadcrumb.css";

function Breadcrumb({ eyebrow = "HEALTH COVER QUIZ", title = "Quiz" }) {
  return (
    <section className="breadcrumb" aria-labelledby="breadcrumb-title">
      <div className="breadcrumb__inner">
        <div className="breadcrumb__content">
          <p className="breadcrumb__eyebrow">{eyebrow}</p>
          <h1 className="breadcrumb__title" id="breadcrumb-title">
            {title}
          </h1>
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb__list">
              <li className="breadcrumb__item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb__separator" aria-hidden="true">
                /
              </li>
              <li className="breadcrumb__item" aria-current="page">
                {title}
              </li>
            </ol>
          </nav>
        </div>
        <div className="breadcrumb__visual">
          <img src={happyFamily} alt="" />
        </div>
      </div>
    </section>
  );
}

export default Breadcrumb;
