
import React from "react";
import CounterUp from '../../lib/CounterUp';
import trackImg from "../../assets/images/financial-advisor/cta/track-01.jpg";
import bgImage from "../../assets/images/financial-advisor/desix-bg.png";
import trackShape from "../../assets/images/financial-advisor/cta/track-shape.png";
import trackImg2 from "../../assets/images/financial-advisor/cta/track-02.jpg";

const counters = [
  { value: 74 },
];

export default function TrackSection() {
  return (
    <section className="track-wrapper track-one">
      <div className="track-one__image ks_fade_anim" data-delay=".3">
        <img src={trackImg} alt="Track Image" />
      </div>

      <div className="track-one__inner section-padding">
        <div
          className="bg-image bg-cover"
          style={{
            backgroundImage: `url(${bgImage})`,
          }}
        ></div>

        <div className="auto-container">
          <div className="fa-section-title">
            <div className="sub-title white-sub-title">Track Record</div>

            <div className="h2 title white-title split-text split-in-right">
              Where Results Speak <br /> Louder Than Words
            </div>
          </div>
        </div>

        <div className="content ks_fade_anim" data-delay=".4">
          <div className="left">
            <div className="h3 num">
              <CounterUp end={counters[0].value} />
              %
            </div>

            <div className="shape">
              <img src={trackShape} alt="Shape" className="shape-1" />
            </div>

            <div className="h3 title">
              74% of Clients Use Our Digital Dashboard
            </div>
          </div>

          <div className="right">
            <div className="image">
              <img src={trackImg2} alt="Track Right" />
            </div>

            <div className="h3 title">
              One Call Change Your Financial Trajectory
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}