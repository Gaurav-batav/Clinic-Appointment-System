import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="bg-backgroundColor text-white rounded-t-3xl mt-8 md:mt-0">
      <div className="max-w-screen-lg mx-auto py-6 px-6 md:px-16">
        <div className="flex flex-col md:flex-row justify-between">
          <div className="f1">
            <h1 className="font-medium text-xl pb-3">About Us</h1>
            <nav className="flex flex-col gap-2 text-base">
              <Link
                to="/about"
                className="hover:text-hoverColor transition-all cursor-pointer"
              >
                About
              </Link>
              <Link
                to="/services"
                className="hover:text-hoverColor transition-all cursor-pointer"
              >
                Services
              </Link>
              <Link
                to="/doctors"
                className="hover:text-hoverColor transition-all cursor-pointer"
              >
                Doctors
              </Link>
            </nav>
          </div>

          <div className="f2">
            <h1 className="text-starting font-medium text-xl pb-3">Services</h1>
            <nav className="flex flex-col gap-2 text-base ">
              <Link
                to="/services"
                className="hover:text-hoverColor transition-all cursor-pointer"
              >
                Lab Test
              </Link>
              <Link
                to="/services"
                className="hover:text-hoverColor transition-all cursor-pointer"
              >
                Health Check
              </Link>
              <Link
                to="/services"
                className="hover:text-hoverColor transition-all cursor-pointer"
              >
                Heart Health
              </Link>
            </nav>
          </div>

          <div className="f3">
            <h1 className=" font-medium text-xl pb-3">Contact Us</h1>
            <nav className="flex flex-col gap-2 text-base">
              <a className="hover:text-hoverColor transition-all cursor-pointer">
                123 Elm Street, Springfield, IL 62701
              </a>
              <a className="hover:text-hoverColor transition-all cursor-pointer">
                support@care.com
              </a>
              <a className="hover:text-hoverColor transition-all cursor-pointer">
                +123-456-7890
              </a>
            </nav>
          </div>
        </div>

        {/* Footer Bottom Text */}
        <div className="copyright mt-4">
          <p className="text-center text-sm py-2">
            &copy; 2025 Developed by
            <span className="text-hoverColor"> Gaurav Batav</span> | All rights
            reserved
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
