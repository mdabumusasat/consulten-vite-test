

import { useState } from "react";

export default function FaqSection() {
  const faqData = [
    {
      question: "Financial consultants handle conflicts?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more It is a long established fact that a reader.",
      delay: ".0s",
    },
    {
      question: "Errors with financial consequences in tax ?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more It is a long established fact that a reader.",
      delay: ".2s",
    },
    {
      question: "Prevention of damage of almost € 43,000?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more It is a long established fact that a reader.",
      delay: ".4s",
    },
    {
      question: "Bad experience with financial service providers?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more It is a long established fact that a reader.",
      delay: ".6s",
    },
    {
      question: "Monthly insurance rates far too high ?",
      answer:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more It is a long established fact that a reader.",
      delay: ".8s",
    },
  ];

  const [activeIndexLeft, setActiveIndexLeft] = useState(0);
  const [activeIndexRight, setActiveIndexRight] = useState(0);

  return (
    <section className="faq-wrapper faq-four section-padding fix">
      <div className="auto-container">
        <div className="row">
          {/* Left FAQ */}
          <div className="col-xl-6">
            <div className="faq-four__faq-content">
              <ul className="accordion-box">
                {faqData.map((item, index) => (
                  <li
                    key={index}
                    className={`accordion block wow fadeInUp ${
                      activeIndexLeft === index ? "active-block" : ""
                    }`}
                    data-wow-delay={item.delay}
                  >
                    <div
                      className={`acc-btn ${
                        activeIndexLeft === index ? "active" : ""
                      }`}
                      onClick={() =>
                        setActiveIndexLeft(
                          activeIndexLeft === index ? null : index
                        )
                      }
                      style={{ cursor: "pointer" }}
                    >
                      {item.question}
                      <div className="icon fa fa-plus"></div>
                    </div>

                    <div
                      className={`acc-content ${
                        activeIndexLeft === index ? "current" : ""
                      }`}
                      style={{
                        display:
                          activeIndexLeft === index ? "block" : "none",
                      }}
                    >
                      <div className="content">
                        <div className="text">{item.answer}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right FAQ */}
          <div className="col-xl-6">
            <div className="faq-four__faq-content">
              <ul className="accordion-box">
                {faqData.map((item, index) => (
                  <li
                    key={index}
                    className={`accordion block wow fadeInUp ${
                      activeIndexRight === index ? "active-block" : ""
                    }`}
                    data-wow-delay={item.delay}
                  >
                    <div
                      className={`acc-btn ${
                        activeIndexRight === index ? "active" : ""
                      }`}
                      onClick={() =>
                        setActiveIndexRight(
                          activeIndexRight === index ? null : index
                        )
                      }
                      style={{ cursor: "pointer" }}
                    >
                      {item.question}
                      <div className="icon fa fa-plus"></div>
                    </div>

                    <div
                      className={`acc-content ${
                        activeIndexRight === index ? "current" : ""
                      }`}
                      style={{
                        display:
                          activeIndexRight === index ? "block" : "none",
                      }}>
                      <div className="content">
                        <div className="text">{item.answer}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}