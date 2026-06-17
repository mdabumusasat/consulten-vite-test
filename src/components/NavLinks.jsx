import { Link } from 'react-router-dom';
import React from 'react';

const NavLinks = () => {
    return (

        <ul className="navigation">
          <li className="dropdown">
            <Link to="/">Home</Link>
            <ul>
              <li><Link to="/">Home Layout 1</Link></li>
              <li><Link to="/index-marketing-consulting">Home Layout 2</Link></li>
              <li><Link to="/index-financial-advisor">Home Layout 3</Link></li>
            </ul>
          </li>
          <li className="current dropdown">
            <Link to="#">Pages</Link>
            <ul>
              <li><Link to="/page-about">About</Link></li>
              <li><Link to="/page-contact">Contact</Link></li>
              <li><Link to="/page-pricing">Pricing</Link></li>
              <li className="dropdown"><Link to="#">Team</Link>
                <ul>
                  <li><Link to="/page-team">Team List</Link></li>
                  <li><Link to="/page-team-details">Team Details</Link></li>
                </ul>
              </li>
              <li className="dropdown"><Link to="#">Shop</Link>
                <ul>
                  <li><Link to="/shop-products">Products</Link></li>
                  <li><Link to="/shop-products-sidebar">Products with Sidebar</Link></li>
                  <li><Link to="/shop-product-details">Product Details</Link></li>
                  <li><Link to="/shop-cart">Cart</Link></li>
                  <li><Link to="/shop-checkout">Checkout</Link></li>
                </ul>
              </li>
              <li><Link to="/page-testimonial">Testimonials</Link></li>
              <li><Link to="/page-faq">Faq</Link></li>
              <li><Link to="/page-404">404</Link></li>
            </ul>
          </li>
          <li className="dropdown"><Link to="#">Projects</Link>
            <ul>
              <li><Link to="/page-project">Our Projects</Link></li>
              <li><Link to="/page-project-details">Project Details</Link></li>
            </ul>
          </li>
          <li className="dropdown"><Link to="#">Services</Link>
            <ul>
              <li><Link to="/page-services">Services List</Link></li>
              <li><Link to="/page-service-details">Services Details</Link></li>
            </ul>
          </li>

          <li className="dropdown"><Link to="#">News</Link>
            <ul>
              <li><Link to="/news-grid">News Grid</Link></li>
              <li><Link to="/news-details">News Details</Link></li>
            </ul>
          </li>
        </ul>

    );
};

export default NavLinks;