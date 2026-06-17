
import React, { useState } from "react";
import { Link } from "react-router-dom";
import pricingIcon4 from '../../assets/images/icons/icon4.png';
import pricingIcon5 from '../../assets/images/icons/icon5.png';
import pricingIcon6 from '../../assets/images/icons/icon6.png';

const pricingPlans = {
  monthly: [
    {
      icon: pricingIcon4,
      title: "Starter Plan",
      price: 399,
      duration: "Monthly",
      save: "Save 35%",
      active: false,
    },
    {
      icon: pricingIcon5,
      title: "Professional Plan",
      price: 660,
      duration: "Monthly",
      save: "Save 35%",
      active: true,
    },
    {
      icon: pricingIcon6,
      title: "Enterprise Plan",
      price: 990,
      duration: "Monthly",
      save: "Save 35%",
      active: false,
    },
  ],

  yearly: [
    {
      icon: pricingIcon4,
      title: "Starter Plan",
      price: 599,
      duration: "Yearly",
      save: "Save 35%",
      active: false,
    },
    {
      icon: pricingIcon5,
      title: "Professional Plan",
      price: 960,
      duration: "Yearly",
      save: "Save 35%",
      active: true,
    },
    {
      icon: pricingIcon6,
      title: "Enterprise Plan",
      price: 1500,
      duration: "Yearly",
      save: "Save 35%",
      active: false,
    },
  ],
};

const features = [
  "Business Consultation",
  "Up to 10 Support Hours/Month",
  "Network Monitoring",
  "Email & Software Setup",
  "Monthly Health Reports",
];

export default function PricingSectionFour() {
  const [billing, setBilling] = useState("monthly");

  return (
    <section className="pricing-wrapper pricing-four section-padding pb-100">
      <div className="auto-container">
        <div className="bc-section-title text-center">
          <div className="sub-title">Working Process</div>

          <h2 className="title split-text split-in-right">
            Affordable Business Consultation
            <br />
            Without Compromise
          </h2>
        </div>
        <div className="pricing-tab-btn">
          <span>Monthly</span>
          <ul className="nav">
            <li className="nav-item">
              <button
                className={`nav-link ${
                  billing === "monthly" ? "active" : ""
                }`}
                onClick={() => setBilling("monthly")}
                type="button"
              />
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${
                  billing === "yearly" ? "active" : ""
                }`}
                onClick={() => setBilling("yearly")}
                type="button"
              />
            </li>
          </ul>
          <span>Yearly</span>
        </div>

        {/* Pricing Cards */}
        <div className="pricing-four__cards ks_fade_anim" data-delay=".3">
          {pricingPlans[billing].map((plan, index) => (
            <div
              key={index}
              className={`pricing-four__single-card ${
                plan.active ? "active" : ""
              }`}>
              <div className="content">
                <div className="head">
                  <div className="icon">
                    <img
                      src={plan.icon}
                      alt={plan.title}
                    />
                  </div>
                  <div className="save">{plan.save}</div>
                </div>
                <div className="title">
                  <h4 className="tag">{plan.title}</h4>
                  <p className="text">
                    It is a long established fact that a reader
                    will be a page when looking
                  </p>
                </div>
                <div className="price">
                  <sup>$</sup>
                  <span>{plan.price}</span>/{plan.duration}
                </div>
                <ul className="list">
                  {features.map((feature, idx) => (
                    <li key={idx}>
                      <i className="fa-solid fa-check" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/page-pricing"
                  className="theme-btn-main">
                  <span className="theme-btn-arrow-left transparent-arrow">
                    <i className="far fa-long-arrow-right" />
                  </span>
                  <span className="theme-btn">
                    Get Started
                  </span>
                  <span className="theme-btn-arrow-right transparent-arrow">
                    <i className="far fa-long-arrow-right" />
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}