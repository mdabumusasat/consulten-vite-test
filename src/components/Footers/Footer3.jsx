
import { Link } from "react-router-dom";
import React from "react";
import footerShape from "../../assets/images/financial-advisor/footer/shape-01.png";
import whiteLogo from "../../assets/images/white-logo.png";

export default function Footer() {
  return (
    <>
    <footer className="footer-wrapper footer-seven section-padding pb-0">
      <div className="auto-container">
        <div className="footer-seven__widget-inner position-relative">
          <div className="shape">
            <img className="shape-1" src={footerShape} alt=""/>
          </div>
          <div className="footer-seven__sec-title">
            <div className="h2 title pb-4">Ready to Work Together?</div>
            <p className="text pb-2 text-white">We believe in delivering top-tier technology solutions without any’s <br /> compromising your budget. Our cost-effective approach </p>
            <div className="btn-wrap pt-4">
              <Link to="/page-contact" rel="nofollow" className="theme-btn-two blue-btn">
                <span>
                  <span className="text-1">Get a Quote</span>
                  <span className="text-2">Get a Quote</span>
                </span>
              </Link>
              <Link to="/page-contact" rel="nofollow" className="theme-btn-two blue-btn">
                <span>
                  <span className="text-1">Contact with Us</span>
                  <span className="text-2">Contact with Us</span>
                </span>
              </Link>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 ks_fade_anim" data-delay=".3">
              <div className="footer-widget pt-0">
                <ul className="usefull-link style-2 d-sm-flex align-items-center">
                  <li><Link to="/page-about">About Us</Link></li>
                  <li><Link to="/page-about">Our Mission</Link></li>
                  <li><Link to="/news-grid">Our Blogs</Link></li>
                  <li><Link to="/page-contact">Help Center</Link></li>
                  <li><Link to="/page-contact">Contact Us </Link></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-4 col-lg-4 col-md-4 col-sm-6 ks_fade_anim" data-delay=".4">
              <div className="footer-widget">
                <div className="logo mb-4"><img src={whiteLogo} alt="" /></div>
                <p className="text border-0">We believe in delivering top-tier technology <br/> solutions without any’s compromising</p>
                  <div className="footer-social-icon">
                    <Link to="#"><i className="fa-brands fa-x-twitter"></i></Link>
                    <Link to="#"><i className="fa-brands fa-facebook-f"></i></Link>
                    <Link to="#"><i className="fa-brands fa-pinterest"></i></Link>
                    <Link to="#"><i className="fa-brands fa-instagram"></i></Link>
                  </div>
                </div>
              </div>
              <div className=" col-xl-4 col-lg-4 col-md-4 col-sm-6 ks_fade_anim" data-delay=".5">
                <div className="footer-widget">
                  <div className="widget-title mb-3"><div className="h5 title">Contact</div></div>
                  <ul className="usefull-link">
                    <li><Link to="/page-contact"><i className="fa-regular fa-phone-volume"></i>+629 555-0129</Link></li>
                    <li><Link to="/page-contact"><i className="fa-regular fa-envelope"></i>demo@example.com</Link></li>
                    <li><Link to="/page-contact"><i className="fa-solid fa-location-dot"></i>1901 Thornridge Cir. Shiloh, Hawaii 81063</Link></li>
                  </ul>
                </div>
              </div>
              <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6 ks_fade_anim" data-delay=".6">
                <div className="footer-widget newsletter style-2">
                  <div className="widget-title mb-3">
                    <div className="h3 title">Join our newsletter for expert insights and tech news.</div>
                  </div>
                  <div className="newsletter-form mt-4 d-flex align-items-center">
                    <input type="text" placeholder="Enter email" />
                    <Link to="/page-contact" rel="nofollow" className="arrow-icon">
                      <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="auto-container">
            <div className="content">
              <p>© Copyright 2026 by Company.com</p>
              <ul className="list d-sm-flex align-items-center text-center text-sm-start mt-3 mt-sm-0">
                <li><Link to="/page-contact">Terms & Condition</Link></li>
                <li><Link to="/page-contact">Privacy Policy</Link></li>
                <li><Link to="/page-contact">Contact us</Link></li>
              </ul>
            </div>
          </div>
        </div>
    </footer>
    </>
  );
}