
import React, { useState } from "react";
import { Link } from "react-router-dom";
import faqImage1 from '../../assets/images/bussiness-consulting/faq/faq-01.jpg';
import faqImage2 from '../../assets/images/bussiness-consulting/faq/faq-02.jpg';

const faqs = [
  {
    question: "Financial consultants handle conflicts?",
    answer:
      "We provide a wide range of services including managed IT support, cloud computing, cybersecurity, custom software development.",
  },
  {
    question: "Errors with financial consequences in tax ?",
    answer:
      "We provide a wide range of services including managed IT support, cloud computing, cybersecurity, custom software development.",
  },
  {
    question: "Prevention of damage of almost € 43,000?",
    answer:
      "We provide a wide range of services including managed IT support, cloud computing, cybersecurity, custom software development.",
  },
  {
    question: "Bad experience with financial service providers?",
    answer:
      "We provide a wide range of services including managed IT support, cloud computing, cybersecurity, custom software development.",
  },
  {
    question: "Monthly insurance rates far too high ?",
    answer:
      "We provide a wide range of services including managed IT support, cloud computing, cybersecurity, custom software development.",
  },
];

export default function FaqSectionOne() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-wrapper faq-one fix">
      <div className="container-fluid">
        <div className="row justify-content-between">
          <div
            className="col-xl-3 col-lg-6 col-md-6 ks_fade_anim"
            data-delay=".3">
            <div className="image-1">
              <img
                src={faqImage1}
                alt="FAQ"
                className="img-fluid"
              />
            </div>
          </div>
          <div
            className="col-xl-4 col-lg-6 col-md-6 ks_fade_anim"
            data-delay=".4">
            <div className="image-2">
              <img
                src={faqImage2}
                alt="FAQ"
                className="img-fluid"
              />
            </div>

            <div className="faq-one__title-info section-bg-5">
              <h3 className="title">
                Couldn't Find Your Answer? See More
                <br />
                Or Ask Us A Question
              </h3>
              <Link
                to="/page-contact"
                className="btn-style2 mt-5">
                <span className="theme-btn-arrow-left">
                  <i className="far fa-long-arrow-right" />
                </span>
                <span className="theme-btn">
                  Get in Touch
                </span>
                <span className="theme-btn-arrow-right">
                  <i className="far fa-long-arrow-right" />
                </span>
              </Link>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div
            className="col-xl-5 col-lg-12 ks_fade_anim"
            data-delay=".5">
            <div className="faq-one__faq-content section-bg-5">
              <div className="bc-section-title pb-5">
                <div className="sub-title white-sub-title">
                  Learn Something about us
                </div>
                <h2 className="title white-title split-text split-in-right">
                  Frequently Asked Questions
                </h2>
              </div>
              <ul className="accordion-box">
                {faqs.map((faq, index) => (
                  <li
                    key={index}
                    className={`accordion block ${
                      activeIndex === index
                        ? "active-block"
                        : ""
                    }`}>
                    <div
                      className={`acc-btn ${
                        activeIndex === index
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        toggleAccordion(index)
                      }
                      style={{ cursor: "pointer" }}>
                      {faq.question}

                      <div className="icon fa fa-plus" />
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
                      }}>
                      <div className="content">
                        <div className="text">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* End FAQ */}
        </div>
      </div>
    </section>
  );
}