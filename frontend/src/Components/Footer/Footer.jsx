import React from "react";
import "./Footer.css";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";

function Footer() {
  return (
    <footer>
      {" "}
      <div className="footer-content">
        <p>&copy;2025 Your E-Learning Platform.All rights reserved.</p>
        <br />
        Made With ❤️ <a href="githublink">Reya Debaraj</a>
        <div className="social link">
          <a href="facebook">
            <FaFacebook></FaFacebook>
          </a>
          <a href="instagram">
            <FaInstagram></FaInstagram>
          </a>
          <a href="telegram">
            <FaTelegramPlane></FaTelegramPlane>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
