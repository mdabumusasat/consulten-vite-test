
import React from "react";
import { Link } from "react-router-dom";
import contactImage from '../../assets/images/marketing-consulting/contact/contact-01.jpg';

export default function ContactThree() {
  return (
    <section className="contact-wrapper contact-three section-padding">
      <div className="auto-container">
        <div className="row">
          <div className="col-xl-6 col-lg-12">
            <div className="image">
              <img
                src={contactImage}
                alt="Contact"
              />
            </div>
            <div className="info-boxes">
              <div className="info-box">
                <span>Any Help?</span>
                <div className="h3 title mb-4">
                  <a href="tel:+1234568000">+1 (234) 568 000</a>
                </div>
              </div>

              <div className="info-box">
                <span>Email</span>
                <div className="h3 title mb-4">
                  <Link to="/">
                    support@gmail.com
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div
            className="offset-xxl-1 col-xxl-5 col-xl-6 col-lg-12 ks_fade_anim"
            data-delay=".3"
            data-fade-from="right"
          >
            <div className="contact-three__contact-form">
              <form className="form-box">
                <div className="mc-section-title">
                  <div className="sub-title">
                    explore Our Service
                  </div>

                  <div className="h2 title split-text split-in-right">
                    Your Free Growth Chat Starts Here
                  </div>
                </div>

                <div className="tag">
                  <span>
                    <i className="fa-solid fa-square"></i>
                    Expert Help
                  </span>

                  <span>
                    <i className="fa-solid fa-square"></i>
                    Proven Results
                  </span>

                  <span>
                    <i className="fa-solid fa-square"></i>
                    Ongoing Support
                  </span>
                </div>

                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="form-clt">
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-clt">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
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
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-clt">
                      <button
                        type="submit"
                        className="theme-btn-main"
                      >
                        <span className="theme-btn-arrow-left transparent-arrow">
                          <i className="far fa-long-arrow-right"></i>
                        </span>

                        <span className="theme-btn">
                          Submit Request
                        </span>

                        <span className="theme-btn-arrow-right transparent-arrow">
                          <i className="far fa-long-arrow-right"></i>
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
    </section>
  );
}