
import React from "react";
import CounterUp from '../../lib/CounterUp';
import funfactImage from '../../assets/images/financial-advisor/funfact-01.jpg';
import funfactBgImage from '../../assets/images/financial-advisor/desix-bg.png';

const counters = [
  { value: 29 },
  { value: 92 },
  { value: 130 },
];

export default function FunfactSection() {
  return (
    <section className="funfact-wrapper funfact-four section-padding">
      <div className="container-fluid">
        <div className="image ks_fade_anim" data-delay=".3">
          <img
            src={funfactImage}
            alt="Funfact"
          />
        </div>
        <div className="row">
          <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 ks_fade_anim" data-delay=".3">
            <div className="funfact-four__single-item style-3 count-box">
              <div
                className="bg-shape bg-cover"
                style={{
                  backgroundImage: `url(${funfactBgImage})`,
                }}
              ></div>
              <div className="h4 tag">Satisfied Clients</div>
              <div className="h2 num">
                <CounterUp end={counters[0].value} />%
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 ks_fade_anim" data-delay=".4">
            <div className="funfact-four__single-item style-2 count-box">
              <div
                className="bg-shape bg-cover"
                style={{
                  backgroundImage: `url(${funfactBgImage})`,
                }}
              ></div>
              <div className="h4 tag">Company Value</div>
              <div className="h2 num">
                <CounterUp end={counters[1].value} />M
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 ks_fade_anim" data-delay=".5">
            <div className="funfact-four__single-item style-3 count-box">
              <div
                className="bg-shape bg-cover"
                style={{
                  backgroundImage: `url(${funfactBgImage})`,
                }}
              ></div>
              <div className="h3 tag">Project Completed</div>
              <div className="h2 num">
                <CounterUp end={counters[2].value} />k
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 ks_fade_anim" data-delay=".6">
            <div className="funfact-four__single-item style-2 count-box">
              <div
                className="bg-shape bg-cover"
                style={{
                  backgroundImage: `url(${funfactBgImage})`,
                }}
              ></div>
              <div className="h4 tag">Team Member</div>
              <div className="h2 num">
                <CounterUp end={123} />+
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}