"use client";

import Image from "next/image";

const benefits = [
  {
    icon: "/icons/routine-guidance.png",
    title: "Daily Routine Guidance",
    desc: "Stay disciplined and consistent.",
  },
  {
    icon: "/icons/toppers-tips.png",
    title: "Tips & Tricks from Toppers",
    desc: "Learn what actually works in the exam.",
  },
  {
    icon: "/icons/interactive-sessions.png",
    title: "Interactive Sessions",
    desc: "Insights on exam patterns and preparation hacks.",
  },
  {
    icon: "/icons/one-on-one.png",
    title: "Dedicated One-on-One Mentorship",
    desc: "Personalized support at every step.",
  },
];

const Section5 = () => (
  <section className="w-full bg-white flex flex-col items-center py-8 md:py-16">
    <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[500px]">
      {/* Left: Student with blue circle */}
      <div className="relative shrink-0 flex justify-center items-center w-full md:w-[48%] min-h-[420px]">
        {/* Blue circle (behind image) */}
        <div
          className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/3 md:left-2/3 md:top-1/2 md:-translate-x-2/3 md:-translate-y-1/2
                        bg-[#106fc5] rounded-full
                        w-[320px] h-80 md:w-[520px] md:h-[520px]
                        z-0"
        />
        {/* Student photo */}
        <div className="relative z-10">
          <Image
            src="/indian-student-web.webp"
            alt="Student"
            width={520}
            height={660}
            className="object-contain rounded-b-full"
            priority
          />
        </div>
      </div>

      {/* Right: Headline and features */}
      <div className="w-full md:w-[53%] flex flex-col justify-center items-start pt-12 md:pt-0 ml-0 md:ml-8">
        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-[#0066ef]">
          Exclusive J
          <span className="text-[#60c13e] hover:text-[#0066ef]">EET</span>{" "}
          SARTHI Benefits
        </h2>

        <div className="w-3/4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-b border-gray-900 pb-6 mb-6">
            {benefits.slice(0, 2).map((benefit, i) => (
              <div
                key={i}
                className="flex flex-col items-start text-left gap-2"
              >
                <Image
                  src={benefit.icon}
                  alt={benefit.title}
                  width={48}
                  height={48}
                  className="mb-2"
                />
                <div className="font-semibold text-lg text-black">
                  {benefit.title}
                </div>
                <div className="text-gray-600 text-[1rem] leading-snug">
                  {benefit.desc}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {benefits.slice(2, 4).map((benefit, i) => (
              <div
                key={i}
                className="flex flex-col items-start text-left gap-2"
              >
                <Image
                  src={benefit.icon}
                  alt={benefit.title}
                  width={48}
                  height={48}
                  className="mb-2"
                />
                <div className="font-semibold text-lg text-black">
                  {benefit.title}
                </div>
                <div className="text-gray-600 text-[1rem] leading-snug">
                  {benefit.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="mt-8 bg-[#0066ef] text-white font-semibold text-lg rounded px-7 py-4 shadow-lg hover:bg-[#60c13e] transition cursor-pointer">
          Enroll For Mentorship
        </button>
      </div>
    </div>
  </section>
);

export default Section5;
