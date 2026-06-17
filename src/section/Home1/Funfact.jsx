
import React from "react";
import CountUp from "react-countup";

const funFacts = [
  {
    id: 1,
    value: 97,
    suffix: "%",
    prefix: "",
    text: "Consistently Delivering Excellence Across a Diverse Client Network",
  },
  {
    id: 2,
    value: 9,
    suffix: "M",
    prefix: "$",
    text: "Built on a Legacy of Purpose-Driven Values That Inspire Growth and Innovation",
  },
  {
    id: 3,
    value: 1.9,
    suffix: "K",
    prefix: "",
    text: "Executed a Transformative Large-Scale Project with Exceptional Outcomes",
  },
  {
    id: 4,
    value: 7.1,
    suffix: "%",
    prefix: "",
    text: "The average premium commercial clients are willing to pay for value-added services.",
  },
];

const FunFactSection = () => {
  return (
    <section className="funfact-wrapper funfact-three section-padding section-bg-5">
      <div className="container-fluid">
        <div className="funfact-three__inner">
          <div className="funfact-three__items">
            {funFacts.map((item, index) => (
              <div
                key={item.id}
                className="funfact-three__single-item count-box ks_fade_anim"
                data-delay={`.${index + 3}`}>
                <div className="h2 num">
                  {item.prefix}
                  <CountUp
                    start={0}
                    end={item.value}
                    duration={3}
                    decimals={item.value % 1 !== 0 ? 1 : 0}
                  />
                  {item.suffix}
                </div>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FunFactSection;