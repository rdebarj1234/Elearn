import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";
function Header() {
  return (
    <header>
      <div className="logo">ELearn</div>
      <div className="link">
        <Link to={"/"}>Home</Link>
        <Link to={"/course"}>Course</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/account"}>Account</Link>
      </div>
    </header>
  );
}

export default Header;
