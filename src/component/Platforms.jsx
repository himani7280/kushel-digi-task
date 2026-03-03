import React from "react";
import {
  FaReact,
  FaWordpress,
  FaPhp,
  FaLaravel,
  FaAndroid,
  FaApple,
} from "react-icons/fa";
import { SiFlutter, SiKotlin } from "react-icons/si";

const platforms = [
  { icon: <FaReact size={55} />, color: "text-cyan-500" },
  { icon: <SiFlutter size={55} />, color: "text-sky-400" },
  { icon: <SiKotlin size={55} />, color: "text-orange-500" },
  { icon: <FaWordpress size={55} />, color: "text-blue-600" },
  { icon: <FaPhp size={55} />, color: "text-indigo-400" },
  { icon: <FaLaravel size={55} />, color: "text-red-500" },
  { icon: <FaAndroid size={55} />, color: "text-green-500" },
  { icon: <FaApple size={55} />, color: "text-black" },
];

const Platforms = () => {
  return (
    <section className="bg-gray-100 py-24 px-6 overflow-x-hidden">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-semibold tracking-widest text-gray-700 mb-14">
          WE USE THIS PLATFORM
        </h2>

        {/* Icons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {platforms.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition duration-300 flex items-center justify-center h-36"
            >
              <div className={item.color}>{item.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platforms;