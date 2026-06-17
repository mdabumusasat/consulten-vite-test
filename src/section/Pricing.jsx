import React from "react";
import { Link } from "react-router-dom";
import pricingShape from "../../assets/images/home-1/pricing-shape-01.png";

const pricingPlans = [
  {
    title: "Basic Plan",
    price: 130,
    discount: "Save 35%",
    delay: ".3",
    active: false,
  },
  {
    title: "Popular Plan",
    price: 160,
    discount: "Save 45%",
    delay: ".5",
    active: true,
  },
  {
    title: "Premium Plan",
    price: 190,
    discount: "Save 40%",
    delay: ".7",
    active: false,
  },
];

const features = [
  "Custom Website Design",
  "Landing Page Design",
  "Your Growth, Our Priority",
  "Efficiency Meets Affordability",
  "Quality Without Compromise",
  "Free Support",
];

const PricingSection = () => {
  return (
    <section className="pricing-wrapper pricing-one section-padding">
      <div className="auto-container">
        <div className="row">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className="col-xl-4 col-lg-6 col-md-6 ks_fade_anim"
              data-delay={plan.delay}
            >
              <div
                className={`pricing-one__single-card ${
                  plan.active ? "active" : ""
                }`}
              >
                <div className="shape">
                  <img
                    className="shape-1"
                    src={pricingShape}
                    alt={plan.title}
                  />
                  <div className="shape-2"></div>
                </div>
                <div className="head">{plan.title}</div>
                <div className="price">
                  <sup>$</sup>
                  <span>{plan.price}</span>/ Monthly
                </div>
                <div className="discount">{plan.discount}</div>
                <ul className="list">
                  {features.map((feature, idx) => (
                    <li key={idx}>
                      <i className="fa-solid fa-circle-check"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link className="theme-btn-main" href="/page-contact">
                  <span className="theme-btn-arrow-left gray-arrow">
                    <i className="far fa-long-arrow-right"></i>
                  </span>
                  <span className="theme-btn theme-btn-light">
                    Select Plan
                  </span>
                  <span className="theme-btn-arrow-right gray-arrow">
                    <i className="far fa-long-arrow-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;