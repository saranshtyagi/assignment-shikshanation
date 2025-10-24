'use client';

import Image from 'next/image';

const topSteps = [
  {
    icon: '/icons/step-onboarding.svg',
    label: 'Onboarding',
    desc: 'Understand your goals & challenges.',
  },
  {
    icon: '/icons/step-support.svg',
    label: 'Daily Support',
    desc: 'Junior mentor checks in regularly.',
  },
  {
    icon: '/icons/step-result.svg',
    label: 'Result',
    desc: 'Consistency + confidence = success.',
  },
];

const bottomSteps = [
  {
    icon: '/icons/step-roadmap.svg',
    label: 'Personal Roadmap',
    desc: 'Senior mentor sets your plan.',
  },
  {
    icon: '/icons/step-review.svg',
    label: 'Review & Adjust',
    desc: 'Senior mentor tracks performance weekly.',
  },
];

const Section4 = () => (
  <section className="w-full flex flex-col items-center py-0 bg-white">
    {/* Heading */}
    <h2 className="text-5xl md:text-5xl font-bold text-center mt-10 mb-15" style={{ color: '#0066ef', letterSpacing: 0 }}>
      How J<span className="text-[#60c13e] hover:text-[#0066ef]">EET</span> SARTHI Mentorship Works?
    </h2>

    {/* Top Steps */}
    <div className="flex flex-row justify-between w-full max-w-7xl mx-auto mt-2 mb-2 px-[7%]">
      {topSteps.map((step, idx) => (
        <div key={idx} className="flex flex-col items-center flex-1">
          <Image
            src={step.icon}
            alt={step.label}
            width={140}
            height={140}
            className="mb-2"
          />
          <div className="mt-2">
            <div className="font-bold text-[1.45rem] text-[#60c13e] mb-1 text-center">{step.label}</div>
            <div className="text-gray-700 font-medium text-base text-center">{step.desc}</div>
          </div>
        </div>
      ))}
    </div>

    {/* Timeline */}
    <div className="w-full max-w-[1500px] mx-auto mt-2 mb-2 px-[7%]">
      <div className="relative h-8">
        {/* Horizontal line */}
        <div className="absolute top-1/2 transform -translate-y-1/2 left-0 right-0 h-2 bg-[#23c415] rounded-full" style={{ height: '4px' }} />
        {/* Timeline nodes */}
        <div className="absolute z-10 w-full flex flex-row justify-between items-center h-full">
          {[0, 1, 2, 3, 4].map((d) => (
            <div
              key={d}
              className="shrink-0 w-6 h-6 border-4 border-[#23c415] rounded-full flex items-center justify-center bg-white"
            >
              <div className="w-4 h-4 bg-[#0066ef] rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Bottom Steps */}
    <div className="grid grid-cols-5 w-full max-w-7xl mx-auto mt-12 px-[7%]">
      <div></div>
      <div className="flex flex-col items-center">
        <Image
          src={bottomSteps[0].icon}
          alt={bottomSteps[0].label}
          width={140}
          height={140}
          className="mb-2"
        />
        <div className="mt-2">
          <div className="font-bold text-[1.40rem] text-[#60c13e] mb-1 text-center">{bottomSteps[0].label}</div>
          <div className="text-gray-700 font-medium text-base text-center">{bottomSteps[0].desc}</div>
        </div>
      </div>
      <div></div>
      <div className="flex flex-col items-center">
        <Image
          src={bottomSteps[1].icon}
          alt={bottomSteps[1].label}
          width={140}
          height={140}
          className="mb-2"
        />
        <div className="mt-2">
          <div className="font-bold text-[1.40rem] text-[#60c13e] mb-1 text-center">{bottomSteps[1].label}</div>
          <div className="text-gray-700 font-medium text-base text-center">{bottomSteps[1].desc}</div>
        </div>
      </div>
      <div></div>
    </div>

    {/* CTA Button */}
    <div className="mt-10 flex justify-center w-3/4 mb-10">
      <button className="bg-[#0066ef] text-white font-semibold text-lg rounded px-4 py-3 shadow-lg hover:bg-[#60c13e] transition min-w-[300px] cursor-pointer">
        Enroll For Mentorship
      </button>
    </div>
  </section>
);

export default Section4;
