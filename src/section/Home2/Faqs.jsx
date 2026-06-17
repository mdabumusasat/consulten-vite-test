
import React, { useState } from "react";
import { Link } from "react-router-dom";
import faqImage1 from '../../assets/images/marketing-consulting/faq/faq-01.jpg';
import faqImage2 from '../../assets/images/marketing-consulting/faq/faq-02.jpg';

const faqData = [
  {
    question: "1. What services do you offer as a Business?",
    answer:
      "We provide a wide range of services including managed IT support, cloud computing, cybersecurity, custom software development.",
  },
  {
    question: "2. How do you determine the right solution?",
    answer:
      "We analyze your business requirements, challenges, and goals to recommend the most effective strategy and solution.",
  },
  {
    question: "3. Can you work with our existing infrastructure?",
    answer:
      "Yes, our team can integrate with and optimize your existing systems while minimizing disruption to your operations.",
  },
  {
    question: "4. How much do your services cost?",
    answer:
      "Pricing depends on project scope, complexity, and requirements. Contact us for a customized quote.",
  },
  {
    question: "5. Do you work with remote or international clients?",
    answer:
      "Absolutely. We work with businesses worldwide through remote collaboration and digital communication channels.",
  },
];

const features = [
  "Audit Support & Representation",
  "Audit Support & Representation",
  "Audit Support & Representation",
  "Audit Support & Representation",
];

export default function FaqTwoSection() {
  const [activeIndex, setActiveIndex] = useState (0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <section className="faq-wrapper faq-two fix section-padding pt-0">
      <div className="auto-container">
        <div className="row">
          {/* Left Side */}
          <div className="col-xl-5 col-lg-12">
            <div className="left-content">
              <div className="mc-section-title">
                <div className="sub-title">Explore Our Service</div>

                <h2 className="title split-text split-in-right">
                  Answers to Your
                  <br />
                  Most Common Consulting Queries!
                </h2>
              </div>

              <div className="image-wrap">
                <div className="image">
                  <img
                    src={faqImage1}
                    alt="FAQ"
                    className="img-fluid"
                  />
                </div>

                <div className="content">
                  <h3 className="title">
                    Have Any Question
                    <br />
                    on Your Minds?
                  </h3>

                  <Link
                    to="/page-contact"
                    className="theme-btn-main mt-4"
                  >
                    <span className="theme-btn-arrow-left transparent-arrow-2">
                      <i className="far fa-long-arrow-right" />
                    </span>

                    <span className="theme-btn theme-btn-white">
                      Get in Touch
                    </span>

                    <span className="theme-btn-arrow-right transparent-arrow-2">
                      <i className="far fa-long-arrow-right" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side FAQ */}
          <div className="col-xl-7 col-lg-12">
            <div className="faq-two__faq-content">
              <ul className="accordion-box">
                {faqData.map((faq, index) => (
                  <li
                    key={index}
                    className={`accordion block ${
                      activeIndex === index
                        ? "active-block"
                        : ""
                    } ${
                      index === faqData.length - 1
                        ? "border-0 pb-0"
                        : ""
                    }`}
                  >
                    <div
                      className={`acc-btn ${
                        activeIndex === index
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        toggleAccordion(index)
                      }
                      style={{ cursor: "pointer" }}
                    >
                      {faq.question}

                      <div className="icon fa fa-plus"></div>
                    </div>

                    <div
                      className={`acc-content ${
                        activeIndex === index
                          ? "current"
                          : ""
                      }`}
                      style={{
                        display:
                          activeIndex === index
                            ? "block"
                            : "none",
                      }}
                    >
                      <div className="content">
                        <div className="text">
                          {faq.answer}
                        </div>

                        <div className="list-wrap">
                          <div className="image-2">
                            <img
                              src={faqImage2}
                              alt="FAQ Details"
                              className="img-fluid"
                            />
                          </div>
                          <ul className="list">
                            {features.map(
                              (feature, idx) => (
                                <li key={idx}>
                                  <i className="fa-solid fa-check" />
                                  {feature}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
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