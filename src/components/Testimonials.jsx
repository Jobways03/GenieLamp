import { useEffect, useState } from "react";
import manImg from "../assets/images/man.png";
import femaleImg from "../assets/images/female.png";

const testimonials = [
  {
    img: manImg,
    name: "Anil Joshi",
    role: "Project Manager",
    text: "Excellent activity and resource planning with great customer satisfaction.",
  },
  {
    img: manImg,
    name: "Mukundh Goyel",
    role: "Project Manager",
    text: "A very good team analyzing and managing projects within deadline.",
  },
  {
    img: femaleImg,
    name: "Arogya Mital",
    role: "Managing Director",
    text: "Ability to finish the accomplished work with great output.",
  },
  {
    img: manImg,
    name: "Aakash",
    role: "Senior Manager",
    text: "Great work by team GenieLamp with effective results and on time.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container-fluid gtco-testimonials">
      <div className="container">
        <div className="text-center mb-4">
          <span className="section-badge">Testimonials</span>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">
            Hear from the businesses and leaders we've partnered with
          </p>
        </div>

        <div className="testimonial-slider">
          <div
            className="slides"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {testimonials.map((t, i) => (
              <div className="slide" key={i}>
                <div className="testimonial-card">
                  <img src={t.img} alt={t.name} className="testimonial-img" />
                  <h5>{t.name}</h5>
                  <span className="role">{t.role}</span>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-stars">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="dots">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === index ? "active" : ""}`}
                onClick={() => setIndex(i)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
