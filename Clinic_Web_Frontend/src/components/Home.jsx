import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import About from "./About";
import Doctors from "./Doctors";
import Services from "./Services";
import Blogs from "./Blogs";
import Footer from "./Footer";
import AppointmentForm from "../models/AppointmentForm";

import homeImage1 from "../assets/img/home.png";
import homeImage4 from "../assets/img/home4.png";
import homeImage5 from "../assets/img/home5.png";

const Home = () => {
  
  const images = [homeImage5, homeImage1, homeImage4];
  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(true);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // Start fade-out effect
      setTimeout(() => {
        setCurrentImage((prevIndex) => (prevIndex + 1) % images.length);
        setFade(true); // Start fade-in effect
      }, 400); // Match the transition duration
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const closeAppointmentForm = () => {
    setShowAppointmentForm(false);
  };
  

  return (
    <>
      <Navbar />
      <div className="relative min-h-screen flex flex-col justify-center items-center text-white overflow-hidden">
        {/* Background Image with Fade Effect */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}
          style={{
            backgroundImage: `url(${images[currentImage]})`,
            backgroundSize: "110% 110%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        > 
        </div>
      </div>

      <About />
      <Doctors />
      <Services />
      <Blogs />
      <Footer />

      {showAppointmentForm && <AppointmentForm closeForm={closeAppointmentForm} />}
    </>
  );
};

export default Home;
