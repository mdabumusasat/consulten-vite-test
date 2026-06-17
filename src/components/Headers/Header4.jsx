import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import NavLinks from '../NavLinks';
import MobileMenu from '../MobileMenu';
import whiteLogo from '../../assets/images/white-logo.png';
const Header4 = ({ handleOpen, handleRemove, searchToggle, handleToggle, scroll }) => {

    return (
    <>
      <header className= {`main-header header-style-one header-1 ${scroll ? "fixed-header" : ""} ${searchToggle ? "moblie-search-active" : ""}`}>
        <div className="auto-container">
          {/* Header Lower */}
          <div className="header-lower">
            {/* Main box */}
            <div className="main-box">
              {/* Nav Box */}
              <div className="nav-outer">
                <div className="logo-box">
                  <div className="logo">
                    <Link to="/"><img src={whiteLogo} alt="" title="Consulten" /></Link>
                  </div>
                </div>
                <div className="outer-box">
                  <nav className="nav main-menu">
                    <NavLinks extraClassName="main-menu-list" />
                  </nav>
                  {/* Main Menu End*/}
                </div>
                <div className="nav-right">
                  <button className="ui-btn search-btn" onClick={handleToggle}>
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </button>
                  <Link to="/page-contact" className="header-btn">Let's Talk</Link>
                  {/* Mobile Nav toggler */}
                  <div className="mobile-nav-toggler d-flex d-xl-none" onClick={handleOpen}>
                    <span></span>
                    <span></span>
                    <span></span>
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
        <div className={`sticky-header ${scroll ? "fixed-header animated slideInDown" : ""}`}>
          <div className="auto-container">
            <div className="inner-container">
              {/*Logo*/}
              <div className="logo">
                <Link to="/"><img src={whiteLogo} alt="img" /></Link>
              </div>
              {/*Right Col*/}
              <div className="nav-outer">
                {/* Main Menu */}
                <nav className="main-menu">
                  <div className="navbar-collapse show collapse clearfix">
                    <ul className="navigation clearfix">
                      <NavLinks extraClassName="main-menu-list" />
                    </ul>
                  </div>
                </nav>
                {/* <!-- Main Menu End--> */}

              </div>
              <div className="nav-right d-flex">
                {/* <!-- Mobile Nav toggler --> */}
                <div className="mobile-nav-toggler style-2" onClick={handleOpen}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <Link to="/page-contact" className="header-btn">Let's Talk</Link>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- End Sticky Menu --> */}
      </header>
    </>
    );
};

export default Header4;