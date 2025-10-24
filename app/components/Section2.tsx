"use client";

import Image from "next/image";

const sectionItems = [
  {
    title: "One-on-One Guidance:",
    desc: "Personalized strategies by top-ranking mentors.",
    icon: "/icons/guidance.png",
  },
  {
    title: "Mock Tests & Feedback",
    desc: "Real exam simulation + analysis = higher scores.",
    icon: "/icons/mock-test.png",
  },
  {
    title: "Constant Doubt Support",
    desc: "Get answers instantly from your junior mentor",
    icon: "/icons/doubt-support.png",
  },
  {
    title: "Progress Tracking",
    desc: "Regular reviews with your senior mentor keep you aligned.",
    icon: "/icons/progress.png",
  },
  {
    title: "Time Mastery",
    desc: "Practice managing every second in the exam hall.",
    icon: "/icons/time.png",
  },
  {
    title: "Stress-Free Prep",
    desc: "Build confidence and mental resilience for exam day.",
    icon: "/icons/stress-free.png",
  },
  {
    title: "Dual Support System",
    desc: "Senior mentor sets your roadmap, junior mentor ensures you follow it daily.",
    icon: "/icons/dual-support.png",
  },
  {
    title: "Proven Shortcuts & Techniques",
    desc: "Learn to solve smarter, faster, and with accuracy.",
    icon: "/icons/shortcuts.png",
  },
  {
    title: "Notes & Resources",
    desc: "Expert-curated, precise, and effective study material.",
    icon: "/icons/resources.png",
  },
];

const Section2 = () => (
  <section className="w-full bg-white flex flex-col items-center pt-6 pb-16">
    {/* HEADER */}
    <h3 className="text-[2.75rem] md:text-[3.0rem] font-bold text-center text-[#0066ef] mb-10 leading-tight">
      Why Choose <br />J
      <span className="text-[#60c13e] hover:text-[#0066ef]">EET</span>
      <span className="text-[#0066ef]"> SARTHI Mentorship?</span>
    </h3>

    {/* FEATURE GRID */}
    <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-x-1 gap-y-1 w-full max-w-6xl px-2">
      {sectionItems.map((item, idx) => (
        <div 
        key={item.title} 
        className={` 
            flex items-center px-9 py-9 min-h-[166px] 
            ${idx < 6 ? "border-b border-black-300 mb-2" : ""}  
            ${[0, 1, 3, 4, 6, 7].includes(idx) ? "border-r border-black-300 mr-2" : ""}  
            ${[1, 2, 4, 5, 7, 8].includes(idx) ? "ml-2" : ""}
            ${idx % 3 === 2 ? "pr-2" : ""}
        `}
        >

          <div className="flex-1">
            <h3 className="font-semibold text-[1.15rem] mb-1 text-[#252525] leading-tight">
              {item.title}
            </h3>
            <p className="text-[0.95rem] text-[#444] font-medium">
              {item.desc}
            </p>
          </div>
          <div className="ml-4 shrink-0 flex items-center">
            <Image
              src={item.icon}
              alt={item.title}
              width={54}
              height={54}
              className="object-contain"
            />
          </div>
        </div>
      ))}
    </div>

    {/* BUTTON */}
    <div className="mt-10 flex justify-center w-full">
      <button className="bg-[#0066ef] text-white font-semibold text-xl rounded-lg px-12 py-3 shadow-lg hover:bg-[#60c13e] transition min-w-[300px] cursor-pointer">
        Enroll For Mentorship
      </button>
    </div>
  </section>
);

export default Section2;
