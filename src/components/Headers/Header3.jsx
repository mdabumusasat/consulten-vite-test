import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import NavLinks from '../NavLinks';
import MobileMenu from '../MobileMenu';
import blackLogo from '../../assets/images/black-logo.png';
import whiteLogo from '../../assets/images/white-logo.png';
const Header3 = ({ handleOpen, handleRemove, searchToggle, handleToggle, scroll }) => {

    return (
    <>
      <header className= {`main-header header-style-four header-2 ${scroll ? "fixed-header" : ""} ${searchToggle ? "moblie-search-active" : ""}`}>
        <div className="container-fluid">
          <div className="header-inner">
            <div className="header-top">
              <ul className="list">
                <li><Link to="/page-contact"><i className="fa-regular fa-envelope"></i>support@gmail.com</Link></li>
                <li className="dot"></li>
                <li><Link to="/page-contact"><i className="fa-regular fa-location-dot"></i>Madison Ave, New York #1234 </Link></li>
              </ul>
              <ul className="list">
                <li><Link to="/page-contact"><i className="fa-regular fa-clock"></i>Sun-Friday, 08am-05pm</Link></li>
              </ul>
            </div>
            <div className="header-lower">
              <div className="main-box">
                <div className="nav-outer">
                  <div className="outer-box">
                    <div className="logo-box">
                      <div className="logo">
                        <Link to="/"><img src={blackLogo} title="Consulten" /></Link>
                      </div>
                    </div>
                    <nav className="nav main-menu">
                      <NavLinks extraClassName="main-menu-list" />
                    </nav>
                    {/* <!-- Main Menu End--> */}
                  </div>
                  <div className="nav-right">
                    <button className="ui-btn search-btn d-none d-sm-block" onClick={handleToggle}>
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                    <Link to="/page-contact" rel="nofollow" className="theme-btn-two d-none d-sm-block">
                      <span>
                        <span className="text-1">Get a Quote</span>
                        <span className="text-2">Get a Quote</span>
                      </span>
                    </Link>
                    {/* <!-- Mobile Nav toggler --> */}
                    <div className="mobile-nav-toggler style-2" onClick={handleOpen}>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- End Header Lower --> */}

        <div className="mobile-menu">
          <div className="menu-backdrop" onClick={handleRemove}/>
          <nav className="menu-box">
            <div className="upper-box">
              <div className="nav-logo"> <Link to="/"><img src={whiteLogo} alt="" /></Link> </div>
              <div className="close-btn" onClick={handleRemove}>
                <i className="icon fa fa-times"></i>
              </div>
            </div>
            <ul className="navigation clearfix">
              <MobileMenu />
            </ul>
            <ul className="contact-list-one">
              <li> 
                <div className="contact-info-box"> <i className="icon lnr-icon-phone-handset"></i> <span className="title">Call Now</span> <Link to="/">+92 (8800) - 98670</Link> </div>
              </li>
              <li> 
                <div className="contact-info-box"> <span className="icon lnr-icon-envelope1"></span> <span className="title">Send Email</span> <Link to="/">help@company.com</Link> </div>
              </li>
              <li> 
                <div className="contact-info-box"> <span className="icon lnr-icon-clock"></span> <span className="title">Send Email</span> Mon - Sat 8:00 - 6:30, Sunday - CLOSED </div>
              </li>
            </ul>
            <ul className="social-links">
              <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
              <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
              <li><Link to="#"><i className="fab fa-pinterest"></i></Link></li>
              <li><Link to="#"><i className="fab fa-instagram"></i></Link></li>
            </ul>
          </nav>
        </div> 
        <div className="search-popup">
          <span className="search-back-drop" onClick={handleToggle}/>
          <button className="close-search" onClick={handleToggle}>
            <span className="fa fa-times"></span>
          </button>
          <div className="search-inner">
            <form method="post" action="/">
              <div className="form-group">
                <input type="search" name="search-field" placeholder="Search..." />
                <button type="submit"><i className="fa fa-search"></i></button>
              </div>
            </form>
          </div>
        </div>

        {/* <!-- Sticky Header  --> */}
        <div className={`sticky-header px-3 ${scroll ? "fixed-header animated slideInDown" : ""}`}>
          <div className="container-fluid">
            <div className="inner-container">
              <div className="logo">
                <Link to="/"><img src={blackLogo} alt="img" /></Link>
              </div>
              <div className="nav-outer">
                {/* <!-- Main Menu --> */}
                <nav className="main-menu">
                  <div className="navbar-collapse show collapse clearfix">
                    <ul className="navigation clearfix">
                      <NavLinks extraClassName="main-menu-list" />
                    </ul>
                  </div>
                </nav>
                {/* <!-- Main Menu End--> */}
              </div>
              <div className="nav-right">
                <button className="ui-btn search-btn d-none d-sm-block" onClick={handleToggle}>
                  <i className="fa-solid fa-magnifying-glass"></i>
                </button>
                <Link to="/page-contact" rel="nofollow" className="theme-btn-two d-none d-sm-block">
                  <span>
                    <span className="text-1">Get a Quote</span>
                    <span className="text-2">Get a Quote</span>
                  </span>
                </Link>
                {/* <!-- Mobile Nav toggler --> */}
                <div className="mobile-nav-toggler style-2" onClick={handleOpen}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- End Sticky Menu --> */}
        </div>
      </header>
    </>
    );
};

export default Header3;