'use client';

import React, { useState } from "react";
import Image from "next/image";

const Section7 = () => {
  const [otpError, setOtpError] = useState("");
  const [isOtpHovered, setIsOtpHovered] = useState(false);
  const [phone, setPhone] = useState("+91");

  const handleSendOtp = (e: React.MouseEvent) => {
    e.preventDefault();
    const valid = /^\+91\d{10}$/.test(phone);
    if (!valid) {
      setOtpError(
        "+91 is not a valid phone number. Please enter a valid Phone Number.\nE.g.:+1XXXXXXXXXX"
      );
    } else {
      setOtpError("");
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value === "" || e.target.value === "+") {
      setPhone("");
    } else if (!e.target.value.startsWith("+91")) {
      setPhone("+91");
    } else {
      setPhone(e.target.value);
    }
  };

  return (
    <>
    <section className="relative w-full min-h-screen flex items-center justify-center bg-blue-900/90">
      {/* Background Image */}
      <Image
        src="/image4.jpg"
        alt="Background"
        fill
        style={{ objectFit: "cover" }}
        quality={75}
        priority
        className="z-0"
      />
      {/* Form Section */}
      <div className="relative z-20 w-full flex flex-col items-center px-2 py-14">
        {/* Heading */}
        <h1 className="text-white font-bold text-4xl md:text-5xl mb-10 text-center drop-shadow-lg">
          Start Your Success Journey With JEET SARTHI
        </h1>
        {/* Form */}
        <form className="w-full max-w-6xl px-2 md:px-0 flex flex-col gap-5">
          {/* Row: Name & Email */}
          <div className="flex flex-col md:flex-row gap-4 w-full">
            <div className="w-full md:w-1/2 flex flex-col">
              <label className="text-white text-lg mb-2 font-semibold">
                Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                placeholder="Name"
                className="pl-3 pr-3 py-2 border bg-white border-gray-300 rounded text-lg focus:outline-[#0066ef]"
                required
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col">
              <label className="text-white text-lg mb-2 font-semibold">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                placeholder="Email"
                className="pl-3 pr-3 py-2 border bg-white border-gray-300 rounded text-lg focus:outline-[#0066ef]"
                required
              />
            </div>
          </div>
          {/* Row: Phone Number & Student Class */}
          <div className="flex flex-col md:flex-row gap-4 w-full items-end">
            <div className="w-full md:w-1/2 flex flex-col">
              <label className="text-white text-lg mb-2 font-semibold">
                Phone Number <span className="text-red-400">*</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="Phone Number"
                className="pl-3 pr-3 py-2 border bg-white border-gray-300 rounded text-lg text-black placeholder-gray-400 focus:outline-[#0066ef]"
                required
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col">
              <label className="text-white text-lg mb-2 font-semibold">
                Student Class <span className="text-red-400">*</span>
              </label>
              <select className="pl-3 pr-3 py-2 border bg-white border-gray-300 rounded text-lg focus:outline-[#0066ef]">
                <option>Dropper</option>
                <option>12th</option>
                <option>11th</option>
                <option>10th</option>
                <option>9th</option>
              </select>
            </div>
          </div>
          {/* Send OTP and error */}
          <div className="w-full md:w-1/2 flex flex-col justify-start">
            <button
              type="button"
              onClick={handleSendOtp}
              onMouseEnter={() => setIsOtpHovered(true)}
              onMouseLeave={() => setIsOtpHovered(false)}
              className={`
                text-[#F14463] text-base font-normal px-5 py-2 rounded transition
                ${isOtpHovered
                  ? "bg-[#F14463] text-white shadow hover:cursor-pointer"
                  : "bg-transparent"
                }
                border-none w-fit
              `}
              style={{
                minWidth: "110px",
                marginLeft: 0,
                marginTop: "0.1rem",
              }}
            >
              Send OTP
            </button>
            {otpError && (
              <div className="w-full mt-3">
                <div className="bg-red-100 border border-red-300 text-red-600 p-4 text-base rounded-lg whitespace-pre-line select-none">
                  {otpError}
                </div>
              </div>
            )}
          </div>
          {/* Row: Exam Type & City */}
          <div className="flex flex-col md:flex-row gap-4 w-full">
            <div className="w-full md:w-1/2 flex flex-col">
              <label className="text-white text-lg mb-2 font-semibold">
                Exam Type <span className="text-red-400">*</span>
              </label>
              <select className="pl-3 pr-3 py-2 border bg-white border-gray-300 rounded text-lg focus:outline-[#0066ef]">
                <option>NEET</option>
                <option>IIT-JEE</option>
                <option>Boards + NEET</option>
                <option>Boards + IIT-JEE</option>
              </select>
            </div>
            <div className="w-full md:w-1/2 flex flex-col">
              <label className="text-white text-lg mb-2 font-semibold">
                City
              </label>
              <input
                type="text"
                placeholder="City"
                className="pl-3 pr-3 py-2 border bg-white border-gray-300 rounded text-lg focus:outline-[#0066ef]"
                required
              />
            </div>
          </div>
          {/* Row: Message/Help */}
          <div className="flex flex-col mb-0">
            <label className="text-white text-lg mb-2 font-semibold">
              How Can We Help?
            </label>
            <select className="pl-3 pr-3 py-2 border bg-white border-gray-300 rounded text-lg focus:outline-[#0066ef]">
              <option>Backlog Management</option>
              <option>Balancing Health and Study</option>
              <option>Consistency in Revision</option>
              <option>Droppers Issues</option>
              <option>Exam Stress and Anxiety</option>
              <option>Handling Mock Tests and Analysis</option>
              <option>How to Prepare for Exams</option>
              <option>Motivation and Burnout</option>
              <option>Paper Strategy</option>
              <option>Peer Pressure and Expectations</option>
              <option>Subject-Wise Problems</option>
              <option>Time Management</option>
              <option>Others</option>
            </select>
          </div>
          {/* Send Button */}
          <button className="w-full bg-[#60c13e] text-white font-semibold py-3 rounded text-lg mt-1 hover:bg-white hover:text-[#60c13e] transition">
            Send
          </button>
        </form>
      </div>
    </section>
    <div className="bg-white mt-10"></div>
    </>
  );
};

export default Section7;
