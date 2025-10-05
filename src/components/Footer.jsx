import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-section">
          <h4>Company</h4>
          <p>About Us</p>
          <p>Careers</p>
          <p>Contact</p>
        </div>
        <div className="footer-section">
          <h4>Support</h4>
          <p>Help Center</p>
          <p>Cancellation</p>
          <p>FAQ</p>
        </div>
        <div className="footer-section">
          <h4>Discover</h4>
          <p>Bus Routes</p>
          <p>Offers</p>
          <p>Travel Tips</p>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaYoutube />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 RedBus Clone. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
