import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1: About */}
        <div className="footer-col">
          <h3>BurgerShop</h3>
          <p>At BurgerShop, we serve juicy, handcrafted burgers.</p>
          <p>Made with love and the finest ingredients.</p>
          <p>Satisfaction is guaranteed, or your hunger back!</p>
        </div>

        {/* Column 2: Location */}
        <div className="footer-col">
          <h4>Visit Us</h4>
          <p>
            123 Burger Street
            <br />
            Food City, FL 45678
          </p>
          <p>Mon - Sun: 11am - 11pm</p>
        </div>

        {/* Column 3: Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#menu">Menu</a>
            </li>
            <li>
              <a href="#order">Order Now</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Socials */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <ul>
              <li>
                <a href="home">Facebook</a>
              </li>
              <li>
                <a href="home">Tiktok</a>
              </li>
              <li>
                <a href="home">Instagram</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <hr />
      <p className="footer-bottom">
        &copy; {new Date().getFullYear()} BurgerShop. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
