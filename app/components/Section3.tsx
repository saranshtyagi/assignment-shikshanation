'use client';

import Image from 'next/image';

const features = [
  {
    icon: '/icons/mentorship.png',
    text: (
      <>
        100+ Years of <br />
        combined <br />
        Mentorship Expertise
      </>
    ),
  },
  {
    icon: '/icons/rankers.png',
    text: (
      <>
        Thousands of <br />
        Aspirants Guided by <br />
        Rankers
      </>
    ),
  },
  {
    icon: '/icons/support.png',
    text: (
      <>
        One-on-One Daily <br />
        Support to Keep You <br />
        Disciplined
      </>
    ),
  },
  {
    icon: '/icons/plans.png',
    text: (
      <>
        Tailored Plans That <br />
        Save Time & <br />
        Maximize Practice
      </>
    ),
  },
];

const Section3 = () => (
  <section
    className="w-full py-20 flex flex-col items-center"
    style={{
      background: 'linear-gradient(90deg, #138bb4 0%, #66bb6a 100%)',
    }}
  >
    <h4 className="text-white font-bold text-5xl md:text-5xl text-center mb-16 drop-shadow-lg">
      Our Experience = Your Results
    </h4>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-7xl mb-12 px-35">
      {features.map((feature, idx) => (
        <div
          key={idx}
          className="bg-white rounded-[3.5rem] flex flex-col items-center justify-between w-full min-h-60 px-2 py-6 shadow-xl border-[#60c13e] border"
        >
          <Image
            src={feature.icon}
            alt=""
            width={90}
            height={90}
            className="mb-2"
          />
          <div className="text-center text-[1.3rem] font-semibold text-black leading-snug mt-3 pb-2">
            {feature.text}
          </div>
        </div>
      ))}
    </div>
    <button className="block bg-white text-[#60c13e] hover:text-[#0066ef] font-semibold text-lg px-12 py-3 rounded-md shadow transition hover:bg-[#e6ffe6] border-2 border-white cursor-pointer">
      Enroll For Mentorship
    </button>
  </section>
);

export default Section3;
