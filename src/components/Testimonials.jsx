import { useEffect, useState } from "react";
import manImg from "../assets/images/man.png";
import femaleImg from "../assets/images/female.png";

export default function Testimonials() {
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

  const [index, setIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container-fluid gtco-testimonials">
      <div className="container">
        <h2 className="text-center mb-5">What our customers say about us.</h2>

        <div className="testimonial-slider">
          <div
            className="slides"
            style={{
              transform: `translateX(-${index * 100}%)`,
            }}
          >
            {testimonials.map((t, i) => (
              <div className="slide" key={i}>
                <div className="testimonial-card">
                  <img src={t.img} alt="" className="testimonial-img" />
                  <h5>
                    {t.name} <br />
                    <span className="role">{t.role}</span>
                  </h5>
                  <p>{t.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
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
