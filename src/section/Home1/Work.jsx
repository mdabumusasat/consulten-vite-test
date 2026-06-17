
import React from "react";
import { Link } from "react-router-dom";
import workImage1 from '../../assets/images/bussiness-consulting/work/work-01.jpg';
import workImage2 from '../../assets/images/bussiness-consulting/work/work-02.jpg';
import workImage3 from '../../assets/images/bussiness-consulting/work/work-03.jpg';
import workImage4 from '../../assets/images/bussiness-consulting/work/work-04.jpg';

const workSteps = [
  {
    step: "Step 01",
    image: workImage1,
    title: "Deep Discovery",
    description:
      "It is a long established fact that a reader will be distracted",
    delay: ".3",
  },
  {
    step: "Step 02",
    image: workImage2,
    title: "Strategic Planning",
    description:
      "It is a long established fact that a reader will be distracted",
    delay: ".4",
  },
  {
    step: "Step 03",
    image: workImage3,
    title: "Seamles Execution",
    description:
      "It is a long established fact that a reader will be distracted",
    delay: ".5",
  },
  {
    step: "Step 04",
    image: workImage4,
    title: "Optimization",
    description:
      "It is a long established fact that a reader will be distracted",
    delay: ".6",
  },
];

export default function WorkSectionTwo() {
  return (
    <section className="work-wrapper work-two section-padding pt-100">
      <div className="auto-container">
        <div className="bc-section-title text-center">
          <div className="sub-title">Working Process</div>
          <h2 className="title split-text split-in-right">
            Shaping the Future Through
            <br />
            Step-by-Step Innovation
          </h2>
        </div>
        <div className="work-two__inner">
          <div className="row">
            {workSteps.map((item, index) => (
              <div
                key={index}
                className="col-xl-3 col-lg-4 col-md-6 ks_fade_anim"
                data-delay={item.delay}>
                <div className="work-two__single-card">
                  <div className="step-btn">
                    <span>{item.step}</span>
                    <i className="fal fa-long-arrow-right" />
                  </div>
                  <div className="image">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="img-fluid"
                    />
                  </div>
                  <h4 className="title">{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="get-in-touch">
            Ready to grow? Let’s build something great together.
            <Link to="/page-contact">Get in Touch</Link>
          </div>
        </div>
      </div>
    </section>
  );
}