
import React, {useState} from "react";
import ModalVideo from 'react-modal-video';
import { Link } from "react-router-dom";
import CounterUp from '../../lib/CounterUp';
import bgImage from "../../assets/images/financial-advisor/desix-bg.png";
import videoImg from "../../assets/images/financial-advisor/video-01.jpg";

const counters = [
  { value: 35 },  
];

export default function VideoSection() {
    const [isOpen, setOpen] = useState(false);
  return (
    <>
    <div className="video-wrapper video-three">
      <div className="container-fluid">
        <div className="video-three__inner">
          <div
            className="content ks_fade_anim"
            data-delay=".4"
            data-fade-from="left">
            <div
              className="bg-shape bg-cover"
              style={{
                backgroundImage: `url(${bgImage})`,
              }}
            ></div>
            <div className="info d-flex align-items-center">
              <div className="h2 num">
                <CounterUp end={counters[0].value} />%
              </div>
              <p>
                Average <br /> Revenue Growth
              </p>
            </div>

            <div className="h3 title">
              We’ve Supported Hundreds of <br /> Businesses in Rebuilding <br />
              Stronger
            </div>

            <Link
              className="theme-btn-main style-2 mt-5"
              to="/page-about"
            >
              <span className="theme-btn-arrow-left transparent-arrow-3 theme-btn-arrow-small">
                <i className="far fa-long-arrow-right"></i>
              </span>

              <span className="theme-btn theme-btn-small theme-btn-transparent text-white">
                Read More
              </span>

              <span className="theme-btn-arrow-right transparent-arrow-3 theme-btn-arrow-small">
                <i className="far fa-long-arrow-right"></i>
              </span>
            </Link>
          </div>

          {/* RIGHT VIDEO */}
          <div
            className="video-box ks_fade_anim"
            data-delay=".4"
            data-fade-from="right"
          >
            <div className="image">
              <img src={videoImg} alt="Video Thumbnail" />
            </div>

            <a
              onClick={() => setOpen(true)}
              className="video-icon video-popup"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fas fa-play"></i>
              <i className="video-button-ripple"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
    <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="L61p2uyiMSo" onClose={() => setOpen(false)} />
    </>
  );
}