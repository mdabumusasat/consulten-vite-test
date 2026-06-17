
import React from "react";
import { Link } from "react-router-dom";
import whiteLogo from "../../assets/images/white-logo.png";

const companyLinks = [
  { title: "About Us", href: "/about" },
  { title: "Our Mission", href: "/about" },
  { title: "Our Blogs", href: "/news-grid" },
  { title: "Help Center", href: "/contact" },
  { title: "Contact Us", href: "/contact" },
];

const contactInfo = [
  {
    title: "+629 555-0129",
    href: "tel:+6295550129",
  },
  {
    title: "demo@example.com",
    href: "mailto:demo@example.com",
  },
  {
    title: (
      <>
        1901 Thornridge Cir. Shiloh,
        <br />
        Hawaii 81063
      </>
    ),
    href: "#",
  },
];

const socialLinks = [
  {
    icon: "fa-brands fa-x-twitter",
    href: "#",
  },
  {
    icon: "fa-brands fa-facebook-f",
    href: "#",
  },
  {
    icon: "fa-brands fa-pinterest",
    href: "#",
  },
  {
    icon: "fa-brands fa-instagram",
    href: "#",
  },
];

export default function FooterSix() {

  return (
    <footer className="footer-wrapper footer-six section-bg-4">
      <div className="auto-container">
        <div className="footer-six__widget-inner">
          <div className="row">
            <div
              className="col-xl-3 col-lg-3 col-md-4 col-sm-6 ks_fade_anim"
              data-delay=".3">
              <div className="footer-widget newsletter">
                <div className="logo mb-4">
                  <Link to="/">
                    <img src={whiteLogo} alt="Logo" />
                  </Link>
                </div>
                <p className="text">
                  We believe in delivering top-tier
                  technology solutions without any’s
                  compromising
                </p>
                <div className="footer-social-icon">
                  {socialLinks.map((item, index) => (
                    <Link
                      key={index}
                      to={item.href}
                      aria-label={`Social Link ${index + 1}`}>
                      <i className={item.icon} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div
              className="col-xl-2 col-lg-2 offset-xl-1 col-md-3 col-sm-5 ks_fade_anim"
              data-delay=".4">
              <div className="footer-widget">
                <div className="widget-title mb-3">
                  <h5 className="title">Company</h5>
                </div>
                <ul className="usefull-link">
                  {companyLinks.map((link, index) => (
                    <li key={index}>
                      <Link to={link.href}>
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div
              className="col-xl-3 col-lg-3 col-md-4 col-sm-6 ks_fade_anim"
              data-delay=".5">
              <div className="footer-widget">
                <div className="widget-title mb-3">
                  <h5 className="title">Contact</h5>
                </div>
                <ul className="usefull-link">
                  {contactInfo.map((item, index) => (
                    <li key={index}>
                      <Link to={item.href}>
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {/* Newsletter */}
            <div
              className="col-xl-3 col-lg-3 col-md-6 col-sm-6 ks_fade_anim"
              data-delay=".6">
              <div className="footer-widget newsletter style-2">
                <div className="widget-title mb-3">
                  <h5 className="title subscribe">
                    Subscribe to Newsletter
                  </h5>
                </div>
                <form className="newsletter-form mt-4 d-flex align-items-center">
                  <input
                    type="email"
                    placeholder="Enter email"
                  />
                  <button
                    type="submit"
                    className="arrow-icon border-0 bg-transparent"
                  >
                    <i className="fa-solid fa-arrow-right" />
                  </button>
                </form>
              </div>
            </div>

            {/* CTA */}
            <div
              className="col-xl-12 ks_fade_anim"
              data-delay=".4"
            >
              <div className="footer-widget-contact">
                <Link
                  to="/page-contact"
                  className="contact"
                >
                  Let&apos;s Connect{" "}
                  <i className="fa-solid fa-arrow-right" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom section-bg-4">
        <div className="auto-container">
          <div className="content border-0">
            <p>
              © Copyright {new Date().getFullYear()} by
              Company.com
            </p>

            <ul className="list d-flex align-items-center">
              <li>
                <Link to="/page-term">
                  Terms & Condition
                </Link>
              </li>

              <li>
                <Link to="">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link to="/page-contact">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}