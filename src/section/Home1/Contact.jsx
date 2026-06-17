
import React, { useState } from "react";
import contactShape from '../../assets/images/bussiness-consulting/contact/shape-01.png';
import contactImage from '../../assets/images/bussiness-consulting/contact/contact-01.jpg';

const contactInfo = [
  {
    title: "Address",
    content: (
      <>
        1901 Thornridge Cir. Shiloh,
        <br />
        Hawaii 81063
      </>
    ),
  },
  {
    title: "Phone",
    content: (
      <>
        +1 (234) 567-890
        <br />
        Mon - Fri: 09:00 - 18:00
      </>
    ),
  },
];

const tags = [
  "Expert Help",
  "Proven Results",
  "Ongoing Support",
];

export default function ContactSectionTwo() {

  return (
    <section className="contact-wrapper contact-two section-padding pt-0">
      <div className="container-fluid">
        <div className="contact-two__inner section-bg-5">
          <img
            src={contactShape}
            alt="Shape"
            className="shape-1"
          />
          <div className="image">
            <img
              src={contactImage}
              alt="Contact"
              className="img-fluid"
            />
          </div>
          <div className="bc-section-title">
            <div className="sub-title white-sub-title">
              Latest Blog & News
            </div>
            <h2 className="title white-title split-text split-in-right">
              Ready to Move Forward?
              <br />
              Let&apos;s Discuss Your Business Goals
            </h2>
          </div>
          <div className="row">
            <div
              className="col-xxl-6 col-xl-12 ks_fade_anim"
              data-delay=".3">
              <div className="contact-two__info-boxes">
                {contactInfo.map((item, index) => (
                  <div
                    key={index}
                    className={`info-box ${
                      index === 0
                        ? "ps-0"
                        : "border-0 pe-0"
                    }`}>
                    <div className="icon flex-shrink-0">
                      <i className="fa-solid fa-quote-left" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {item.title}
                      </h5>
                      <p className="text">
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="col-xxl-6 col-xl-12 ks_fade_anim"
              data-delay=".4"
            >
              <div className="contact-one__contact-form contact-two__contact-form">
                <form
                  className="form-box">
                  <h3 className="title">
                    Schedule a Free Consultation
                  </h3>
                  <div className="tag">
                    {tags.map((tag, index) => (
                      <span key={index}>
                        <i className="fa-regular fa-check" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="form-clt">
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name"
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-clt">
                        <input
                          type="email"
                          name="email"
                          placeholder="Email"
                        />
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="form-clt">
                        <input
                          type="text"
                          name="subject"
                          placeholder="Subject"
                        />
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="form-clt">
                        <textarea
                          rows={4}
                          name="message"
                          placeholder="Message"
                        />
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-clt">
                        <button
                          type="submit"
                          className="theme-btn-main border-0">
                          <span className="theme-btn-arrow-left transparent-arrow">
                            <i className="far fa-long-arrow-right" />
                          </span>
                          <span className="theme-btn">
                            Submit Request
                          </span>
                          <span className="theme-btn-arrow-right transparent-arrow">
                            <i className="far fa-long-arrow-right" />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}