import React from "react";
import { CheckCircle } from "lucide-react";
import main from "../assets/main.png"

const Client = () => {
  return (
    <section className=" py-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
         <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-10">
            WE ARE KNOW FOR
          </h2>

          <ul className="space-y-6">
            {[
              "99.9% Uptime with web acceleration. Caching and compression enabled High-Traffic Websites & Apps development service to scale up sales and support hundreds of thousands of users in a fast, reliable manner.",
              "Clear terms and conditions, Robust data security to protect your customers' information. Providing Complete Ownership and Control your project. No Fake Commitment, Delivery on time",
              "Free Website Audit, Quick Review, 24x7 tech support. Easy to use complete Website Application end-to-end Analytics With Accelerated Mobile Pages (AMP)",
              "Use of Latest technologies like React Web Development, Vue JS Web Development, NodeJS Web Developers for web development & Website design service in India.",
              "Website UX UI Design, Wireframing, Prototyping in figma before actually developing the webpages to make sure we’re heading towards the right direction.",
            ].map((text, index) => (
              <li key={index} className="flex gap-4">
                <CheckCircle className="text-green-500 mt-1" size={22} />
                <p className="text-gray-600 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>

          <button className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-semibold flex items-center gap-2 transition">
            CALL NOW
            <span className="text-xl">→</span>
          </button>
        </div>

          <div className="flex justify-center">
          <div className="relative">
                 <img
              src={main}
              alt="Person"
              className="relative w-[330px] h-[350px] object-cover rounded-full"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Client;