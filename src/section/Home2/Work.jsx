
import React from "react";

const workSteps = [
  {
    step: "Step 01",
    title: "Discover & Analyze",
    description: "It is a long established fact that a reader",
  },
  {
    step: "Step 02",
    title: "Plan & Strategize",
    description: "It is a long established fact that a reader",
  },
  {
    step: "Step 03",
    title: "Execute & Implement",
    description: "It is a long established fact that a reader",
  },
  {
    step: "Step 04",
    title: "Monitor & Optimize",
    description: "It is a long established fact that a reader",
  },
];

export default function WorkThreeSection() {
  return (
    <section className="work-wrapper work-three section-padding">
      <div className="auto-container">
        <div className="mc-section-title text-center">
          <div className="sub-title">Explore Our Service</div>

          <h2 className="title split-text split-in-right">
            Selected Case Studies That
            <br />
            Reflect Our Expertise
          </h2>
        </div>

        <div
          className="work-three__items ks_fade_anim"
          data-delay=".3"
        >
          {workSteps.map((item, index) => (
            <div
              className="work-three__single-item"
              key={index}
            >
              <div className="content">
                <div className="num">{item.step}</div>

                <h4 className="title">
                  {item.title.split(" & ").map((part, i) => (
                    <span key={i}>
                      {part}
                      {i === 0 && (
                        <>
                          {" "}
                          &amp;
                          <br />
                        </>
                      )}
                    </span>
                  ))}
                </h4>

                <p className="text">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}