"use client";

import React, { useState } from "react";
import Image from "next/image";

const HeroSection = () => {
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
      // Trigger OTP logic here
    }
  };
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // If user deletes "+91", show placeholder
    if (e.target.value === "" || e.target.value === "+") {
      setPhone("");
    } else if (!e.target.value.startsWith("+91")) {
      setPhone("+91");
    } else {
      setPhone(e.target.value);
    }
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center">
      <Image
        src="/image2.jpg"
        alt="Background"
        fill
        style={{ objectFit: "cover" }}
        quality={75}
        priority
        className="z-0"
      />
      <div className="relative z-20 flex w-full h-full px-4 md:px-0 items-center">
        {/* Left section */}
        <div className="flex flex-col justify-center text-white w-full md:w-1/2 pl-4 md:pl-50">
          <h1 className="font-bold text-4xl md:text-5xl mb-6">
            Secure Your Dream <br />
            Rank in <span className="">NEET & JEE</span> with <br />
            JEET SARTHI
          </h1>
          <p className="font-semibold text-lg mb-6">
            Powered by Shiksha Nation
          </p>
          <hr className="border-t border-white mb-6 w-full" />
          <p className="font-semibold text-lg">
            Personalized One-on-One Mentorship from IITians <br /> &amp; Doctors Who’ve
            Already Cracked It
          </p>
        </div>

        {/* Right section */}
        <div className="w-full md:w-1/2 flex justify-center pr-40">
          <form className="px-8 py-8 w-full max-w-xl flex flex-col">
            <h2 className="text-[2rem] font-bold mb-5 text-center text-white">
              Book your FREE First Session
            </h2>

            {/* Row 1: Name + Email */}
            <div className="flex gap-4 mb-4">
              <div className="w-1/2 flex flex-col">
                <label className="text-white font-semibold text-lg mb-2">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Name"
                  className="pl-3 pr-3 pt-2 pb-2 border bg-white border-gray-300 rounded focus:outline-[#0066ef]"
                  required
                />
              </div>
              <div className="w-1/2 flex flex-col">
                <label className="text-white font-semibold text-lg mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Email"
                  className="pl-3 pr-3 pt-2 pb-2 border bg-white border-gray-300 rounded focus:outline-[#0066ef]"
                  required
                />
              </div>
            </div>

            {/* Row 2: Phone + Student Class */}
            <div className="flex gap-4 mb-2 items-end">
              <div className="w-1/2 flex flex-col">
                <label className="text-white font-semibold text-lg mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder="Phone Number"
                  className="pl-3 pr-3 pt-2 pb-2 border bg-white border-gray-300 rounded focus:outline-[#0066ef] text-black placeholder-gray-400"
                  required
                />
              </div>
              <div className="w-1/2 flex flex-col">
                <label className="text-white font-semibold text-lg mb-2">
                  Student Class <span className="text-red-500">*</span>
                </label>
                <select className="pl-3 pr-3 pt-2 pb-2 border bg-white border-gray-300 rounded focus:outline-[#0066ef]">
                  <option>Dropper</option>
                  <option>12th</option>
                  <option>11th</option>
                  <option>10th</option>
                  <option>9th</option>
                </select>
              </div>
            </div>

            {/* Send OTP row */}
            <div className="flex items-center space-x-3 mb-0 mt-0">
              <button
                type="button"
                onClick={handleSendOtp}
                onMouseEnter={() => setIsOtpHovered(true)}
                onMouseLeave={() => setIsOtpHovered(false)}
                className={`
                  text-[#F14463] text-lg font-normal px-5 py-2 rounded transition
                  ${
                    isOtpHovered
                      ? "bg-[#F14463] text-white shadow hover:cursor-pointer"
                      : "bg-transparent"
                  }
                  border-none
                `}
                style={{
                  minWidth: "110px",
                  marginLeft: 0,
                  marginTop: "0.25rem",
                }}
              >
                Send OTP
              </button>
            </div>

            {/* OTP Error */}
            {otpError && (
              <div className="w-full my-2">
                <div className="bg-red-100 border border-red-300 text-red-600 mt-2 p-4 text-base rounded-lg whitespace-pre-line select-none">
                  {otpError}
                </div>
              </div>
            )}

            {/* Row 3: Exam Type + City */}
            <div className="flex gap-4 mb-4 mt-2">
              <div className="w-1/2 flex flex-col">
                <label className="text-white font-semibold text-lg mb-2">
                  Exam Type <span className="text-red-500">*</span>
                </label>
                <select className="p-3 border border-gray-300 rounded focus:outline-[#0066ef] bg-white">
                  <option>NEET</option>
                  <option>IIT-JEE</option>
                  <option>Boards + NEET</option>
                  <option>Boards + IIT-JEE</option>
                </select>
              </div>
              <div className="w-1/2 flex flex-col">
                <label className="text-white font-semibold text-lg mb-2">
                  City
                </label>
                <input
                  type="text"
                  placeholder="City"
                  className="p-3 border border-gray-300 rounded focus:outline-[#0066ef] bg-white"
                  required
                />
              </div>
            </div>

            {/* Row 4: Message/Help */}
            <div className="flex flex-col mb-6">
              <label className="text-white font-semibold text-lg mb-2">
                How Can We Help?
              </label>
              <select className="p-3 border border-gray-300 rounded focus:outline-[#0066ef] bg-white">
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
            <button className="w-full bg-[#60c13e] text-white font-semibold py-3 rounded text-[1rem] mt-2 hover:bg-white hover:text-[#60c13e] transition">
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
