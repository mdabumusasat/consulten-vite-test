import React from "react";
import { Link } from "react-router-dom";
import CounterUp from "../../lib/CounterUp";

const counters = [
  { value: 78 },
  { value: 200 },
  { value: 33 },
];

export default function FunFactSection() {
  return (
    <section className="funfact-wrapper funfact-one section-padding">
      <div className="auto-container">
        <div className="row align-items-center">

          <div
            className="col-xl-6 col-lg-10 ks_fade_anim"
            data-delay=".3"
            data-fade-from="left"
          >
            <div className="section-title">
              <div className="sub-title">
                <div className="dot"></div>
                <span>Fun Facts</span>
              </div>

              <div className="h2 title text_invert">
                Where Creativity <br className="d-none d-xl-block" />
                Transforms Ideas Into <br className="d-none d-xl-block" />
                Digital Experiences
              </div>

              <p>
                It is a long established fact that a reader will be distracted by
                the readable content of a page when looking at its layout. The
                point of using Lorem Ipsum is...
              </p>
            </div>

            <div className="get-in-touch">
              Elevate Your Business with Bold Creativity{" "}
              <Link to="/page-contact">Get in Touch</Link>
            </div>
          </div>

          <div className="col-xl-6 col-lg-12">
            <div
              className="funfact-one__items ks_fade_anim"
              data-delay=".3"
              data-fade-from="right"
            >
              <div className="funfact-one__shape"></div>

              <div className="funfact-one__single-item count-box style-1">
                <div className="dot"></div>
                <div className="h2 num">
                  <CounterUp end={counters[0].value} />
                  %
                </div>
                <div className="h5 tag">Satisfied Clients</div>
              </div>

              <div className="funfact-one__items style-2">
                <div className="funfact-one__single-item count-box style-1">
                  <div className="dot"></div>
                  <div className="h2 num">
                    <CounterUp end={counters[1].value} />
                    +
                  </div>
                  <div className="h5 tag">Projects Completed</div>
                </div>

                <div className="funfact-one__single-item count-box style-1">
                  <div className="dot"></div>
                  <div className="h2 num">
                    <CounterUp end={counters[2].value} />
                    +
                  </div>
                  <div className="h5 tag">Team Members</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
