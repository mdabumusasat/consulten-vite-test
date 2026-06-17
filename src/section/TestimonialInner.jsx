
import React from "react";
import client01 from "../../assets/images/sass-landing-home/testimonial/client-01.png";
import client02 from "../../assets/images/sass-landing-home/testimonial/client-02.png";
import client03 from "../../assets/images/sass-landing-home/testimonial/client-03.png";
import client04 from "../../assets/images/sass-landing-home/testimonial/client-04.png";
import client05 from "../../assets/images/sass-landing-home/testimonial/client-05.png";

export default function TestimonialGridSection() {
  const testimonials = [
    {
      name: "Annette Black",
      role: "Marketing Director",
      image: client01,
    },
    {
      name: "Annette Black",
      role: "Marketing Director",
      image: client02,
    },
    {
      name: "Annette Black",
      role: "Marketing Director",
      image: client03,
    },
    {
      name: "Annette Black",
      role: "Marketing Director",
      image: client04,
    },
    {
      name: "Annette Black",
      role: "Marketing Director",
      image: client05,
    },
    {
      name: "Annette Black",
      role: "Marketing Director",
      image: client01,
    },
  ];

  return (
    <section className="testimonial-wrapper testimonial-three section-bg-3 style-two section-padding">
      <div className="auto-container">

        <div className="row">

          {testimonials.map((item, index) => (
            <div className="col-xl-4 col-lg-6 col-md-6" key={index}>
              <div className="testimonial-three__single-card mb-20">

                {/* Stars */}
                <div className="star">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fa-solid fa-star-sharp"></i>
                  ))}
                </div>

                {/* Text */}
                <p className="text">
                  “I had no idea how much fun checking weather can be. Also, it has
                  lots of valuable insights & guidance in it.”
                </p>

                {/* Client Info */}
                <div className="clints-info">

                  <div className="infu">
                    <div className="image">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="name-info">
                      <div className="h5 name">{item.name}</div>
                      <span>{item.role}</span>
                    </div>
                  </div>

                  <div className="icon">
                    <i className="fa-solid fa-quote-right"></i>
                  </div>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}