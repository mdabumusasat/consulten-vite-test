import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import NavLinks from '../NavLinks';
import MobileMenu from '../MobileMenu';
import whiteLogo from '../../assets/images/white-logo.png';
const Header = ({ handleOpen, handleRemove, searchToggle, handleToggle, scroll }) => {
  
    return (
    <>
      <header className={`main-header header-style-one header-2 section-bg-5 ${scroll ? "fixed-header" : ""} ${searchToggle ? "moblie-search-active" : ""}`}> 
        <div className="header-top section-bg-5">
          <ul className="list">
            <li><Link to="/page-contact"><i className="fa-regular fa-envelope"></i>support@gmail.com</Link></li>
            <li><Link to="/page-contact"><i className="fa-regular fa-location-dot"></i>Madison Ave, New York #1234 </Link></li>
          </ul>
          <ul className="list">
            <li><Link to="/page-contact"><i className="fa-regular fa-clock"></i>Sun-Friday, 08am-05pm</Link></li>
          </ul>
        </div>
        <div className="container-fluid"> 
          <div className="header-lower"> 
            <div className="main-box"> 
              <div className="nav-outer">
                <div className="outer-box">
                  <div className="logo-box">
                    <div className="logo"><Link to="/"><img src={whiteLogo} alt="" title="Consulten" /></Link></div>
                  </div>
                  <nav className="nav main-menu">
                    <NavLinks />
                  </nav>
                </div>
                <div className="nav-right">
                  <div className="call-infu d-xxl-block d-none">
                    <div className="icon"><i className="fa-solid fa-phone"></i></div>
                    <span>Call : +1 (234) 5678</span> </div>
                  <button className="ui-btn search-btn d-none d-sm-block" onClick={handleToggle}>
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </button>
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
        <div className={`sticky-header ${scroll ? "fixed-header animated slideInDown" : ""}`}>
          <div className="container-fluid">
            <div className="inner-container"> 
              <div className="logo"> <Link to="/"><img src={whiteLogo} alt="img" /></Link> </div>
              <div className="nav-outer"> 
                <nav className="main-menu">
                  <div className="navbar-collapse show collapse clearfix">
                    <ul className="navigation clearfix">
                      <NavLinks />
                    </ul>
                  </div>
                </nav>
              </div>
              <div className="nav-right">
                <div className="call-infu d-none d-xl-block">
                  <div className="icon"><i className="fa-solid fa-phone"></i></div>
                  <span>Call : +1 (234) 5678</span>
                </div>
                <button className="ui-btn search-btn d-none d-sm-block" onClick={handleToggle}>
                  <i className="fa-solid fa-magnifying-glass"></i>
                </button>
                <div className="mobile-nav-toggler style-2" onClick={handleOpen}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
    );
};

export default Header;