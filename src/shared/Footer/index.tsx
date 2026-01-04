import React from "react";
import { FaYoutube, FaInstagram } from "react-icons/fa6";
import Logo from "../../assets/logo.png";

import { } from "react-icons"
import { FaFacebook } from "react-icons/fa";
const Footer = () => {
  return (
    <footer className="bg-black h-[12rem] py-6 w-full border-t-2 border-white">
      <div className="container mx-auto flex flex-col items-center text-center md:flex-row md:justify-between">
        <div className="mb-4 md:mb-0">
          <a href="/">
            {/* <div className="w-[6.5rem] flex justify-center items-center">
              <img src={Logo} alt="Logo" width="180" height="40" className="h-10 w-auto" />
            </div> */}

            <p className="text-white text-sm">WILLA MANUEL OFFICIAL</p>
          </a>
          
        </div>

        <div className="flex space-x-6">
          <a
            href="https://youtube.com/@thefungamesshow?feature=shared"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-white text-2xl hover:text-gray-700 transition-colors"
          >
            <FaYoutube />
          </a>
          <a
            href="https://www.facebook.com/share/16hTzzQ26e/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-white text-2xl hover:text-gray-700 transition-colors"
          >
            <FaFacebook />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white text-2xl hover:text-gray-700 transition-colors"
          >
            <FaInstagram />
          </a>
          {/* <a
            href="https://www.twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="text-white text-2xl hover:text-gray-700 transition-colors"
          >
            <FaXTwitter />
          </a> */}
        </div>

      </div>
    </footer>
  );
};

export default Footer;
