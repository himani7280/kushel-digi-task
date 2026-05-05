import React from "react";
import Title from "./Title";

const features = [
  {
    title: "Great UI / UX",
    description:
      "Our designs have great UI which results in great UX as well.",
  },
  {
    title: "SEO Friendly",
    description:
      "Our websites are built with features to help your website rank higher.",
  },
  {
    title: "Clean Coding",
    description:
      "Coding is kept clean and optimised as per industry standard.",
  },
  {
    title: "Responsive Design",
    description:
      "Our Designs are device friendly across all platforms and screen sizes.",
  },
];

const AboutUs = () => {
  const title ="About us suthar"
  return (
    <section id="about" className="relative  py-20 px-6 lg:px-20 overflow-x-hidden">
   
      <h1 className="absolute top-10 left-10 text-[120px] font-bold text-gray-200 mb-20 opacity-50 select-none hidden lg:block">
        ABOUT US
      </h1>

      {/* <Title title={title}/> */}

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start relative z-10 mt-24">
      
        <div className="mt-10">
          <h3 className="text-2xl text-gray-700 mb-2 font-semibold">
            Hire Top Website
          </h3>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Designers & Developers
          </h2>

          <p className="text-gray-600 leading-relaxed mb-8">
            If you’re looking to hire expert website designers and developers,
            you've come to the right place to construct a website that stands
            out in aesthetics and functionality. We have the ability to offer
            a wide range of services. As we have a comprehensive understanding
            of website design and exposure across sectors all over the world,
            we also build websites that provide customers with the best first
            impression on digital platforms.
          </p>

          <button className="bg-slate-800 text-white px-8 py-3 rounded-md hover:bg-slate-900 transition duration-300 shadow-md">
            QUICK ENQUIRY
          </button>
        </div>

            <div className="grid sm:grid-cols-2 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="border border-blue-400 rounded-lg p-8 bg-white shadow-sm hover:shadow-md transition duration-300"
            >
              <h3 className="text-xl font-semibold text-blue-600 mb-4">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
       </section>
  );
};

export default AboutUs;