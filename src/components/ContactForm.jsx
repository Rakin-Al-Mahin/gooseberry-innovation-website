"use client";

import Image from "next/image";
import React, { useState } from "react";

const ContactForm = () => {
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!businessName.trim()) {
      newErrors.businessName = "Name or Business Name is required.";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      newErrors.email = "Invalid email format.";
    }

    if (number) {
      if (!/^\+[0-9]{7,15}$/.test(number)) {
        newErrors.number =
          "Contact number must start with a '+' sign and contain 7-15 digits.";
      } else if (/^(\+0+)$/.test(number)) {
        newErrors.number = "Contact number cannot consist only of zeros.";
      }
    }

    // if (!message.trim()) {
    //   newErrors.message = "Message is required.";
    // } else if (!/^[A-Za-z\s.,?!'";:@-]+$/.test(message)) {
    //   newErrors.message =
    //     "Message can only contain letters, spaces, @ and punctuation marks.";
    // }
    if (!message.trim()) {
      newErrors.message = "Message is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Construct the mailto link
    const subject = encodeURIComponent(`Inquiry from ${businessName}`);
    const body = encodeURIComponent(
      `Name/Business: ${businessName}\nEmail: ${email}\nContact Number: ${
        number || "Not Provided"
      }\n\nMessage:\n${message}`
    );
    const mailtoLink = `mailto:gooseberryinnovation@gmail.com?subject=${subject}&body=${body}`;

    // Open the mail client
    window.location.href = mailtoLink;
  };

  return (
    <div className="container mx-auto flex flex-col lg:flex-row gap-10 p-10">
      {/* Left Container */}
      <div className="flex-1 text-center flex flex-col items-center justify-center">
        <h2 className="font-playfairDisplay font-bold text-4xl md:text-4xl leading-[70px] mb-6 bg-[#A5A5A514] p-8 rounded-2xl text-center">
          <span className="text-[#0056B3]">Connect</span> with Our Team of
          Experts
        </h2>
        <p className="font-playfairDisplay font-bold text-2xl leading-8 text-[#0056B3] opacity-95">
          Reach out to us - we're here for you!
        </p>
        <p className="font-playfairDisplay font-semibold text-xl leading-6 text-center">
          Discover more - connect with us for unparalleled services!
        </p>
        <div className="mt-10">
          <Image
            src="/images/contact-appear.gif"
            height={250}
            width={300}
            alt="Atom Image"
            unoptimized
          />
        </div>
      </div>

      {/* Right Container */}
      <form
        onSubmit={handleFormSubmit}
        className="flex-1 flex flex-col gap-4 bg-[#F3F3F3] rounded-[20px] py-5 px-8 md:px-20"
      >
        <div>
          <label
            htmlFor="businessName"
            className="font-openSans font-normal text-xl leading-7 text-black"
          >
            Your Name or Business
          </label>
          <input
            id="businessName"
            className={`w-full border border-solid ${
              errors.businessName ? "border-red-500" : "border-black"
            } rounded-[20px] px-4 py-2 bg-[#689DD814] placeholder-gray-500`}
            type="text"
            placeholder="Enter Business or Your Name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            required
          />
          {errors.businessName && (
            <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="email"
            className="font-openSans font-normal text-xl leading-7 text-black"
          >
            Email Address
          </label>
          <input
            id="email"
            className={`bg-[#689DD814] w-full border border-solid ${
              errors.email ? "border-red-500" : "border-black"
            } rounded-[20px] px-4 py-2 placeholder-gray-500`}
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="number"
            className="font-openSans font-normal text-xl leading-7 text-black"
          >
            Contact Number{" "}
            <span className="text-sm text-gray-500">(optional)</span>
          </label>
          <input
            id="number"
            className={`bg-[#689DD814] w-full border border-solid ${
              errors.number ? "border-red-500" : "border-black"
            } rounded-[20px] px-4 py-2 placeholder-gray-500`}
            type="text"
            placeholder="Enter your Number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />
          {errors.number && (
            <p className="text-red-500 text-sm mt-1">{errors.number}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className="font-openSans font-normal text-xl leading-7 text-black"
          >
            Feedback
          </label>
          <textarea
            id="message"
            required
            className={`bg-[#689DD814] w-full border border-solid ${
              errors.message ? "border-red-500" : "border-black"
            } rounded-[20px] px-4 py-2 placeholder-gray-500 h-24`}
            placeholder="Leave your message here"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="font-playfairDisplay font-normal text-2xl leading-8 text-white bg-[#1671D2] opacity-80 rounded-3xl px-8 py-2 self-center"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
