import React, { useState } from "react";

const faqs = [
  "How much does a website consultant cost?",
  "How much should I pay for website design?",
  "How much does a small website cost?",
  "How much does a basic 5 page website cost?",
  "How long does a website take to build?",
  "Is maintaining the website is costly?",
];

const FaqSection = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="bg-[#f3f4f6] py-24 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-semibold tracking-[6px] text-gray-700">
            FREQUENTLY ASKED{" "}
            <span className="text-blue-500 font-normal">QUESTION</span>
          </h2>
          <p className="text-gray-500 mt-6 text-lg">
            Here are some common queries and question that brands ask.
          </p>
        </div>

         <div className="grid md:grid-cols-2 gap-8">
          {faqs.map((question, index) => (
            <div
              key={index}
              className="bg-[#e5e7eb] rounded-xl px-8 py-6 flex justify-between items-center"
            >
              <h3 className="text-lg text-gray-700">
                {question}
              </h3>

              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-12 h-12 flex items-center justify-center bg-blue-500 text-white rounded-full text-2xl"
              >
                +
              </button>
            </div>
          ))}
        </div>
        <div className="text-center mt-24">
          <h3 className="text-3xl text-gray-700 mb-10 font-medium">
            Got More Questions On Your Mind?
          </h3>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-16 py-5 text-lg rounded-md transition">
            Ask Us a question →
          </button>
        </div>

      </div>
    </section>
  );
};

export default FaqSection;