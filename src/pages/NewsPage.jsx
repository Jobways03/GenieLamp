import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import news1 from "../assets/images/news1.jpg";
import news2 from "../assets/images/news2.jpg";
import news3 from "../assets/images/news3.jpg";

export default function NewsPage() {
  const newsList = [
    {
      img: news1,
      title: "Goal of analytics is to improve the business.",
      text: "Analytical skills are valuable across every department. Being able to analyze data and make informed decisions creates stronger business outcomes.",
    },
    {
      img: news2,
      title: "Human Logic in Decision Making",
      text: "Deductive reasoning and logical thinking help professionals evaluate situations effectively and make smarter decisions.",
    },
    {
      img: news3,
      title: "Environment within IT industry",
      text: "The IT industry continues to evolve with rapid advancements, requiring updated skills and continuous new learning.",
    },
    {
      img: news1,
      title: "Aenean ultrices lorem quis blandit tempor.",
      text: "Donec non sem mi. Nullam a feugiat augue, et porta metus. Nulla mollis lobortis lectus.",
    },
    {
      img: news2,
      title: "Nam vel nisi eget odio pulvinar iaculis.",
      text: "Hac habitasse platea dictumst. Maecenas tincidunt arcu sed ornare purus risus.",
    },
    {
      img: news3,
      title: "Morbi faucibus odio sollicitudin risus.",
      text: "Nullam a feugiat augue. Fusce aliquet turpis. Morbi euismod purus non ligula.",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Header */}
      <div
        className="container-fluid"
        style={{
          background: "linear-gradient(90deg, #1ec0f1, #1d3ede)",
          padding: "60px 0",
          color: "white",
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        <h1 className="fw-bold">Latest News & Articles</h1>
        <p style={{ maxWidth: "700px", margin: "10px auto" }}>
          Stay updated with insights, industry trends, and thought leadership.
        </p>
      </div>

      {/* News Grid */}
      <div className="container">
        <div className="row">
          {newsList.map((item, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card shadow-sm border-0 h-100">
                <img src={item.img} alt="" className="card-img-top" />

                <div className="card-body text-left">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text">{item.text}</p>

                 
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
