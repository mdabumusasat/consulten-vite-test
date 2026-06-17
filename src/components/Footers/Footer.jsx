
import React from "react";
import { Link } from "react-router-dom";
import footerShape from "../../assets/images/bussiness-consulting/footer-shape.png";
import whiteLogo from "../../assets/images/white-logo.png";

const Footer = () => {

  return (
      <footer className="footer-wrapper footer-five section-bg-5">
        <div className="shape"> <img src={footerShape} alt="" className="shape-1"/> </div>
        <div className="auto-container">
          <div className="footer-five__top style-1 py-5 d-sm-flex align-items-center justify-content-between">
            <div className="logo mb-3 mb-sm-0"> <img src={whiteLogo} alt="" /> </div>
            <div className="footer-social-icon  mt-0">
              <Link to="#"><i className="fa-brands fa-x-twitter"></i></Link>
              <Link to="#"><i className="fa-brands fa-facebook-f"></i></Link>
              <Link to="#"><i className="fa-brands fa-pinterest"></i></Link>
              <Link to="#"><i className="fa-brands fa-instagram"></i></Link>
            </div>
          </div>
          <div className="footer-five__widget-inner">
            <div className="row">
              <div className="col-xl-5 col-lg-5 col-md-6 col-sm-12 col-12">
                <div className="footer-widget newsletter style-2">
                  <div className="widget-title mb-3"><div className="h5 title">About</div></div>
                  <p className="text">We believe in delivering top-tier technology solutions without any’s compromising your budget. Our cost-effective approach ensures get maximum </p>
                  <div className="newsletter-form mt-4 d-flex align-items-center">
                    <input type="text" placeholder="Enter email" />
                    <Link to="#" rel="nofollow" className="arrow-icon"> <i className="fa-solid fa-arrow-right"></i> </Link>
                  </div>
                  <div className="form-check mt-3 d-flex">
                    <input className="form-check-input" type="checkbox" />
                    <label className="form-check-label"> I Agree to the <span>privacy policy.</span> </label>
                  </div>
                </div>
              </div>
              <div className="col-xl-2 col-lg-2 col-md-3 col-sm-4 col-6 d-none d-md-block">
                <div className="footer-widget pt-0 mt-0">
                  <div className="line"></div>
                </div>
              </div>
              <div className="col-xl-2 col-lg-2 col-md-3 col-sm-6">
                <div className="footer-widget">
                  <div className="widget-title mb-3"><div className="h5 title">Company</div></div>
                  <ul className="usefull-link">
                    <li><Link to="/page-about">About </Link></li>
                    <li><Link to="/page-about">Careers</Link></li>
                    <li><Link to="/news-grid">Our Blogs</Link></li>
                    <li><Link to="/page-contact">Help Center</Link></li>
                    <li><Link to="/page-contact">Contact Us </Link></li>
                  </ul>
                </div>
              </div>
              <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
                <div className="footer-widget mb-5 mb-md-0">
                  <div className="widget-title mb-3"><div className="h5 title">Contact</div></div>
                  <ul className="usefull-link">
                    <li><Link to="#">+629 555-0129</Link></li>
                    <li><Link to="#">demo@example.com</Link></li>
                    <li><Link to="#">1901 Thornridge Cir. Shiloh, Hawaii 81063</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom section-bg-5">
          <div className="auto-container">
            <div className="content">
              <p>© Copyright 2026 by Company.com</p>
              <ul className="list d-sm-flex align-items-center mt-3 mt-md-0 text-center">
                <li><Link to="/page-contact">Terms & Condition</Link></li>
                <li><Link to="/page-contact">Privacy Policy</Link></li>
                <li><Link to="/page-contact">Contact us</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
  );
};

export default Footer;