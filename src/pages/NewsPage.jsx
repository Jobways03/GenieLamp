import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import news1 from "../assets/images/news1.jpg";
import news2 from "../assets/images/news2.jpg";
import news3 from "../assets/images/news3.jpg";

const newsList = [
  {
    img: news1,
    tag: "Analytics",
    title: "Goal of analytics is to improve the business.",
    text: "Analytical skills are valuable across every department. Being able to analyze data and make informed decisions creates stronger business outcomes.",
  },
  {
    img: news2,
    tag: "Leadership",
    title: "Human Logic in Decision Making",
    text: "Deductive reasoning and logical thinking help professionals evaluate situations effectively and make smarter decisions.",
  },
  {
    img: news3,
    tag: "Industry",
    title: "Environment within IT industry",
    text: "The IT industry continues to evolve with rapid advancements, requiring updated skills and continuous new learning.",
  },
];

export default function NewsPage() {
  return (
    <>
      <Navbar />

      {/* ============ PAGE HEADER ============ */}
      <div className="news-page-header">
        <div className="container">
          <span
            className="section-badge"
            style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
          >
            Blog
          </span>
          <h1>Latest News & Articles</h1>
          <p>
            Stay updated with insights, industry trends, and thought leadership.
          </p>
        </div>
      </div>

      {/* ============ NEWS GRID ============ */}
      <section className="news-page-grid">
        <div className="container">
          <div className="row">
            {newsList.map((item, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div className="news-page-card">
                  <div className="news-page-img-wrap">
                    <img src={item.img} alt={item.title} />
                    <span className="news-page-tag">{item.tag}</span>
                  </div>
                  <div className="news-page-body">
                    <h5>{item.title}</h5>
                    <p>{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
