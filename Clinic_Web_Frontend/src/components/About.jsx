import React from "react";
import img from "../assets/img/about.jpg";
import Navbar from "./Navbar";


const About = () => {
  return (
    <>
    <Navbar />
    <div className="aboutsection min-h-screen flex flex-col lg:flex-row justify-between items-center lg:px-32 px-5 pt-24 lg:pt-16 gap-5">
      <div className="aboutsectionpara w-full lg:w-3/4 space-y-4">
      <h1 className="about-heading heading text-center mt-5">About Us</h1>

        <p className=" text-justify lg:text-start">
        At Wellness Infinite Hospital, we are committed to providing high-quality, patient-focused healthcare services in a welcoming environment. Our clinic brings together experienced doctors, modern technology, and compassionate care to meet the needs of every patient. Whether it’s routine check-ups or specialized treatments, we ensure personalized attention and exceptional medical care. With a focus on preventive health and wellness, we strive to help you lead a healthier, happier life. Your health and satisfaction are our top priorities.
        </p>
        <p className="text-justify lg:text-start">
        our clinic is designed to make healthcare accessible and stress-free for everyone. From advanced diagnostic facilities to a wide range of services, we aim to address all your healthcare needs under one roof. Our dedicated team works tirelessly to ensure timely and efficient care, creating a trustworthy and supportive relationship with every patient. At Wellness Infinite Hospital, we’re not just a clinic—we’re your partners in health.
        </p>
      </div>
      <div className="aboutsectionimg  w-full lg:w-3/4">
        <img className=" rounded-lg" src={img} alt="img" />
      </div>
    </div>
    </>
  );
};

export default About;
