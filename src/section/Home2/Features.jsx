
import React from "react";

const features = [
  {
    number: "01",
    icon: "flaticon-tech flaticon-tech-Choose-marketing-1",
    title: (
      <>
        Strategic Business <br />
        Planning
      </>
    ),
    description:
      "Our experienced advisors provide smart, research-backed investment solutions designed to grow",
  },
  {
    number: "02",
    icon: "flaticon-tech flaticon-tech-structure-1",
    title: (
      <>
        Brand Positioning & <br />
        Messaging
      </>
    ),
    description:
      "Our experienced advisors provide smart, research-backed investment solutions designed to grow",
  },
  {
    number: "03",
    icon: "flaticon-tech flaticon-tech-trophy-1-1",
    title: (
      <>
        Multi-Channel Campaign <br />
        Management
      </>
    ),
    description:
      "Our experienced advisors provide smart, research-backed investment solutions designed to grow",
  },
  {
    number: "04",
    icon: "flaticon-tech flaticon-tech-structure-1",
    title: (
      <>
        Lead Generation <br />
        Strategy
      </>
    ),
    description:
      "Our experienced advisors provide smart, research-backed investment solutions designed to grow",
  },
];

export default function FeaturesSectionFour() {
  return (
    <section className="features-wrapper features-four section-padding">
      <div
        className="features-four__cards ks_fade_anim"
        data-delay=".3"
      >
        {features.map((feature, index) => (
          <div
            className="features-four__single-card"
            key={index}
          >
            <div className="head">
              <div className="icon">
                <i className={feature.icon}></i>
              </div>

              <div className="num">
                {feature.number}
              </div>
            </div>

            <h4 className="title">
              {feature.title}
            </h4>

            <p className="text">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}