import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import { FaCode } from "react-icons/fa";

const services = [
  {
    icon: <MdDesignServices size={55} className="text-blue-500" />,
    title: "UI/UX DESIGN",
    description:
      "An ordinary solution can dominate the Industry with significant design which is why, We at Kushel Digi make sure to provide you with innovative and user-friendly designs. User interface and User Experience design is an integral part of any digital marketing strategy and online enterprise.",
  },
  {
    icon: <FaShoppingCart size={55} className="text-blue-500" />,
    title: "E-COMMERCE DEVELOPMENT",
    description:
      "The growth of any business requires the use of e-commerce as a channel and instrument. Everything is now easy to reach and merely a click away. E-commerce solutions have made the relationship between the client and the consumer more effective and user-friendly.",
  },
  {
    icon: <FaCode size={55} className="text-blue-500" />,
    title: "WEBSITE & APP DEVELOPMENT",
    description:
      "Our team of experts strives to develop the ideal website in accordance with your needs and expectations. Having a website for your business increases your credibility and awareness among the audiences.",
  },
];

const Services = () => {
  return (
    <section id="services" className="relative bg-gray-50 py-20 px-6 overflow-x-hidden">
  
<div className="z-50 absolute -right-48 top-0 
w-[500px] h-[400px] 
bg-blue-100 opacity-40 
rounded-[30%_60%_30%_60%]"


>
</div>
      <div className="max-w-7xl mx-auto relative z-10">

             <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold tracking-widest text-gray-700">
            OUR SERVICES
          </h2>
          <p className="text-gray-500 mt-3 text-lg">
            We are expert in
          </p>
        </div>

               <div className="grid md:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-lg p-10 bg-white hover:shadow-md transition duration-300 flex flex-col"
            >
              <div className="mb-6">{item.icon}</div>

              <h3 className="text-blue-600 text-xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                {item.description}
              </p>

              <div className="mt-auto flex items-center gap-3 text-blue-600 font-medium cursor-pointer group">
                <span className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white group-hover:scale-110 transition">
                  <FaArrowRight size={14} />
                </span>
                <span className="text-sm">LEARN MORE</span>
              </div>
            </div>
          ))}
        </div>

               <div className="flex justify-center mt-16">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-md text-lg font-medium flex items-center gap-3 transition">
            Get Started
            <FaArrowRight />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Services;