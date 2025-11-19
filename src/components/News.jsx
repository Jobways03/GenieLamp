import { useEffect, useState } from "react";
import news1 from "../assets/images/news1.jpg";
import news2 from "../assets/images/news2.jpg";
import news3 from "../assets/images/news3.jpg";

export default function News() {
  const newsData = [
    {
      img: news1,
      title: "Goal of analytics is to improve the business.",
      text: "Analytical skills are valuable in any job. Being able to analyze data and make informed recommendations makes you indispensable...",
    },
    {
      img: news2,
      title: "Human Logic in Decision Making",
      text: "Deductive reasoning is used to derive conclusions from known truths. Logic is essential for decision-making...",
    },
    {
      img: news3,
      title: "Environment within IT industry",
      text: "The IT industry has evolved rapidly, driven by demand from education, corporations, and government...",
    },
    {
      img: news1,
      title: "Aenean ultrices lorem quis blandit tempor...",
      text: "Donec non sem mi. In hac habitasse platea dictumst. Nullam a feugiat augue...",
    },
    {
      img: news2,
      title: "Nam vel nisi eget odio pulvinar iaculis...",
      text: "Donec non sem mi. Nulla mollis lobortis lectus. Maecenas tincidunt arcu sed ornare...",
    },
    {
      img: news3,
      title: "Morbi faucibus odio sollicitudin risus...",
      text: "Nullam a feugiat augue. Nulla mollis lobortis lectus. Etiam vitae quam sit amet...",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const auto = setInterval(() => {
      setIndex((prev) => (prev + 1) % newsData.length);
    }, 3000);
    return () => clearInterval(auto);
  }, []);

  return (
    <div className="container-fluid gtco-news" id="news">
      <div className="container">
        <h2 className="text-center mb-5">Latest News & Articles</h2>

        <div className="news-slider">
          <div
            className="news-track"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {newsData.map((item, i) => (
              <div className="news-slide" key={i}>
                <div className="news-card">
                  <img src={item.img} alt="" className="news-img" />
                  <div className="news-content">
                    <h5>{item.title}</h5>
                    <p>{item.text}</p>
                    
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="news-dots">
            {newsData.map((_, i) => (
              <span
                key={i}
                className={`news-dot ${i === index ? "active" : ""}`}
                onClick={() => setIndex(i)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
