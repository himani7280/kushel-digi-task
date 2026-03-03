import React from 'react';

const Consultation = () => {
  return (
    <section className="py-16 bg-[#2c2c2c] overflow-x-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Get Free Consultation
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Book An Appointment With Our Team Through Google Meet / Zoom Call
        </p>
        <button className="bg-white text-blue-600 px-10 py-4 rounded-lg font-semibold hover:bg-gray-100 transition text-lg inline-flex items-center gap-2">
          Schedule a meeting <span>→</span>
        </button>
      </div>
    </section>
  );
};

export default Consultation;