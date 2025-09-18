"use client";

import { useState } from "react";
import ServicesPopup from "./ServicesPopup";
import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
} from "react-icons/fa6";
import { MdEmail, MdLocationOn, MdWhatsapp } from "react-icons/md";

const Footer = () => {
  const [isServicePopupOpen, setIsServicePopupOpen] = useState(false);
  const closeServicePopup = () => setIsServicePopupOpen(false);
  return (
    <>
      <footer className="bg-[#061C34] text-white">
        {/* Main Footer Content */}
        <div className="w-[1292px] max-w-full mx-auto flex flex-col md:flex-row justify-between gap-8 px-4 py-8">
          <div className="flex flex-col items-start">
            <div className="mb-4">
              <Link href="/">
                <Image
                  src="/images/footer-logo.png"
                  alt="AgileDot Logo"
                  width={260}
                  height={80}
                  priority
                />
              </Link>
            </div>
            {/* <h2 className="font-bold text-2xl mb-2">&lt;agileDot&gt;</h2> */}
            <p className="text-sm max-w-xs leading-relaxed">
              IT Services and IT Consulting
            </p>
          </div>

          {/* Quick Links Section */}
          <div className="flex flex-col items-start">
            <h3 className="font-bold text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-gray-300 transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <button
                  onClick={() => setIsServicePopupOpen(true)}
                  className="hover:text-gray-300 transition-colors duration-200"
                >
                  Services
                </button>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-gray-300 transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gray-300 transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-gray-300 transition-colors duration-200"
                >
                  Privacy & Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-conditions"
                  className="hover:text-gray-300 transition-colors duration-200"
                >
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col items-start">
            <h3 className="font-bold text-xl mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <MdEmail className="h-5 w-5 mr-2" />{" "}
                <a
                  href="mailto:gooseberryinnovation@gmail.com"
                  className="hover:text-gray-300 transition-colors duration-200"
                >
                  gooseberryinnovation@gmail.com
                </a>
              </li>
              <li className="flex items-center">
                <MdWhatsapp className="h-5 w-5 mr-2" /> +8801617651071
              </li>
              <li className="flex items-start">
                <MdLocationOn className="h-5 w-5 mr-2 mt-2" />
                <div>
                  H#632/4000, Chandgaon, <br /> Chattogram, Bangladesh.
                </div>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex mt-4 space-x-4">
              <Link
                href="https://www.facebook.com/profile.php?id=61559402430541&mibextid=ZbWKwL"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF className="h-6 w-6 hover:text-gray-300 transition-colors duration-200" />
              </Link>

              <Link
                href="https://www.linkedin.com/company/gooseberry-innovation-bd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="h-6 w-6 hover:text-gray-300 transition-colors duration-200" />
              </Link>
              {/* <Link
                href="https://x.com/agileDot_LLC"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaXTwitter className="h-6 w-6 hover:text-gray-300 transition-colors duration-200" />
              </Link> */}
              {/* <Link
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram className="h-6 w-6 hover:text-gray-300 transition-colors duration-200" />
              </Link> */}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="w-[1292px] max-w-full mx-auto border-t border-white">
          <div className="flex flex-col lg:flex-row justify-between items-center px-4 py-4 text-sm">
            {/* Left Text */}
            <p className="text-left lg:text-start w-full lg:w-auto">
              © 2025 Gooseberry Innovation. All rights reserved.
            </p>

            {/* Right Text */}
            <p className="md:text-right lg:text-end w-full lg:w-auto">
              <Link
                href="/privacy-policy"
                className="hover:text-gray-300 transition-colors duration-200"
              >
                Privacy & Policy
              </Link>{" "}
              |{" "}
              <Link
                href="/terms-conditions"
                className="hover:text-gray-300 transition-colors duration-200"
              >
                Terms and Conditions
              </Link>
            </p>
          </div>
        </div>
      </footer>
      <ServicesPopup isOpen={isServicePopupOpen} onClose={closeServicePopup} />
    </>
  );
};

export default Footer;
