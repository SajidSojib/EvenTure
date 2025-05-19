import React from 'react';
import { Link } from 'react-router';
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
const Footer = () => {
    return (
      <div className="bg-[#307a62]">
        <footer className="w-11/12 md:w-10/12 mx-auto  text-white py-14 flex flex-col md:flex-row gap-6 md:gap-0 justify-between items-center">
          {/* left */}
          <div className="">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/logoRound.jpeg"
                alt="nav logo"
                className="w-10 rounded-full border-0"
              />
              <h1 className="text-3xl font-bold">Eventure</h1>
            </Link>
            <small>Copyright © 2025 - All right reserved</small>
          </div>

          {/* middle */}
          <div className='text-center'>
            <p className="underline text-lg">
              <a href="">Terms and Conditions</a>
            </p>
            <p className="underline text-lg">
              <a href="">Privacy Policy</a>
            </p>
          </div>

          {/* right */}
          <div>
            <p className="text-lg">Socials</p>
            <div className="flex gap-3">
              <a href="">
                <FaFacebook size={30} />
              </a>
              <a href="">
                <FaTwitter size={30} />
              </a>
              <a href="">
                <FaLinkedin size={30} />
              </a>
              <a href="">
                <FaGithub size={30} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    );
};

export default Footer;