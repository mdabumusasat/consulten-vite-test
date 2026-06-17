
import React from "react";
import { Link } from "react-router-dom";
import CounterUp from '../../lib/CounterUp';
import featureIcon1 from '../../assets/images/icons/icon1.png';
import featureIcon2 from '../../assets/images/icons/icon2.png';
import featureIcon3 from '../../assets/images/icons/icon3.png';
import featuresImage from '../../assets/images/bussiness-consulting/features/features-01.jpg';

const counters = [
  { value: 6708 },  
];

const features = [
  {
    icon: featureIcon1,
    title: "Tailored Business Strategy",
    description:
      "It is a long established fact that a reader will be distracted by the best readable content of a page",
    delay: ".3",
  },
  {
    icon: featureIcon2,
    title: "Leadership & Team Advisory",
    description:
      "It is a long established fact that a reader will be distracted by the best readable content of a page",
    delay: ".4",
  },
  {
    icon: featureIcon3,
    title: "Customer Care & Support",
    description:
      "It is a long established fact that a reader will be distracted by the best readable content of a page",
    delay: ".5",
  },
];

export default function FeaturesThree() {
  return (
    <section className="features-wrapper features-three section-padding">
      <div className="auto-container">
        <div className="bc-section-title text-center">
          <div className="sub-title">Powerful Features</div>
          <h2 className="title split-text split-in-right">
            Our Exciting and Powerful Features
          </h2>
        </div>
        <div className="features-three__inner">
          <div className="row justify-content-between">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`${
                  index > 0 ? "offset-xxl-1" : ""
                } col-xxl-3 col-xl-4 col-lg-4 col-md-6 ks_fade_anim`}
                data-delay={feature.delay}>
                <div className="features-three__single-card">
                  <div className="head">
                    <div className="icon">
                      <img
                        src={feature.icon}
                        alt={feature.title}
                      />
                    </div>

                    <h4 className="title">{feature.title}</h4>
                  </div>

                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="row align-items-center">
          <div
            className="col-xxl-7 col-lg-6 col-md-6 ks_fade_anim"
            data-delay=".3"
            data-fade-from="left">
            <div className="features-three__image">
              <img
                src={featuresImage}
                alt="Business Growth"
                className="img-fluid"
              />
            </div>
          </div>
          <div
            className="offset-xl-1 col-xl-4 col-lg-6 col-md-6 ks_fade_anim"
            data-delay=".3"
            data-fade-from="right">
            <div className="features-three__content count-box">
              <div className="h2 num">
                <CounterUp end={counters[0].value} />
                K+
              </div>
              <h3 className="title">
                Follow the right strategy to drive business growth.
              </h3>
              <p className="text">
                We deliver top-tier tech solutions without compromising your
                budget—maximizing value at every step.
              </p>
              <Link to="/page-contact" className="theme-btn-main">
                <span className="theme-btn-arrow-left transparent-arrow">
                  <i className="far fa-long-arrow-right" />
                </span>
                <span className="theme-btn">Get in Touch</span>
                <span className="theme-btn-arrow-right transparent-arrow">
                  <i className="far fa-long-arrow-right" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}