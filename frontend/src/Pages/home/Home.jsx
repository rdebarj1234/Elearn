import { Divider } from "@material-ui/core";
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import Testimonial from "../../Components/testimonial/Testimonial";
import Footer from "../../Components/Footer/Footer";

function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <div className="home">
        <div className="home-content">
          <h1>Welcome to our E-learning Platform</h1>
          <p>Learn,Grow,Excel</p>
          <button className="common-btn" onClick={() => navigate("/courses")}>
            Get Started
          </button>
        </div>
      </div>
      <Testimonial></Testimonial>
      <Footer></Footer>
    </div>
  );
}

export default Home;
