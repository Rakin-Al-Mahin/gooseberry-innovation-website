"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDownIcon } from "@heroicons/react/solid";
import ServicesPopup from "./ServicesPopup";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicePopupOpen, setIsServicePopupOpen] = useState(false);

  const closeServicePopup = () => setIsServicePopupOpen(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

  return (
    <div className="relative">
      {/* Navbar */}
      <nav className="fixed w-screen top-0 z-50 bg-[#061C34] h-[100px] shadow-md">
        <div className="max-w-screen mx-auto px-6 flex justify-between items-center h-full">
          <Link href="/">
            <Image
              className="ml-0"
              src="/images/logo.png"
              alt="logo"
              width={260}
              height={80}
            />
          </Link>

          {/* Mobile Hamburger Menu */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden text-white focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex absolute right-0 transform -translate-x-20 space-x-12 text-white font-medium text-lg items-center">
            <li>
              <Link href="/" className="hover:text-gray-300">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gray-300">
                About
              </Link>
            </li>
            <li>
              <button
                onClick={() => setIsServicePopupOpen(true)}
                className="flex items-center cursor-pointer hover:text-gray-300"
              >
                Services
                <ChevronDownIcon className="ml-2 w-5 h-5" />
              </button>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gray-300">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile Links */}
        {isMobileMenuOpen && (
          <div className="fixed top-[100px] left-0 w-full bg-[#061C34] md:hidden z-40">
            <ul className="flex flex-col space-y-6 p-6 text-white font-medium text-lg">
              <li>
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-gray-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-gray-300"
                >
                  About
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    setIsServicePopupOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center hover:text-gray-300"
                >
                  Services
                  <ChevronDownIcon className="ml-2 w-5 h-5" />
                </button>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-gray-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Services Popup */}
      <ServicesPopup isOpen={isServicePopupOpen} onClose={closeServicePopup} />
    </div>
  );
};

export default Navbar;
