export default function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 py-24 bg-[#e9f0f7] grid md:grid-cols-2 gap-10 items-center overflow-x-hidden">
    
          <div>
        <p className="text-gray-600 mb-3">Welcome to Kushel Digi</p>

        <h2 className="text-5xl font-bold leading-tight mb-6">
          Revolutionising your business <br />
          through Technology.
        </h2>

        <p className="text-gray-600 mb-8 max-w-lg">
          We are a leading company, which has been offering technology
          solutions across the globe for almost 5 years.
        </p>

        <div className="flex gap-4 mb-8">
          <button className="bg-[#2f3e5c] text-white px-6 py-3 rounded">
            QUICK ENQUIRY
          </button>

          <button className="bg-blue-600 text-white px-6 py-3 rounded flex items-center gap-2">
            📞 9045301702
          </button>
        </div>

        <div className="flex flex-wrap gap-6 text-gray-700">
          <p>• UI/UX DESIGN</p>
          <p>• WEBSITE & APP DEVELOPMENT</p>
          <p>• E-COMMERCE DEVELOPMENT</p>
        </div>
      </div>

   
      <div className="relative">
      
        <div className="absolute -bottom-20 -right-0 w-96 h-96 bg-blue-200 rounded-full z-0"></div>
        <div className="relative z-10 bg-[#1f2328] text-white p-8 rounded shadow-xl">
          <h3 className="text-xl font-semibold mb-2 text-center">
            Hire A Top Global Talent To Grow Your Business !
          </h3>
          <p className="text-center text-gray-300 mb-6">Get Free Quote</p>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name*"
              className="bg-white text-black px-3 py-2 rounded"
            />
            <input
              type="text"
              placeholder="Phone Number*"
              className="bg-white text-black px-3 py-2 rounded"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="bg-white text-black px-3 py-2 rounded"
            />
            <select className="bg-white text-black px-3 py-2 rounded">
              <option>Services</option>
              <option>UI/UX Design</option>
              <option>Web Development</option>
              <option>E-Commerce</option>
            </select>
          </div>

          <h4 className="mt-6 mb-2">Additional Details</h4>

          <div className="grid grid-cols-2 gap-4">
            <select className="bg-white text-black px-3 py-2 rounded">
              <option>Select Budget</option>
              <option>₹50k - ₹1L</option>
              <option>₹1L - ₹5L</option>
            </select>

            <input
              type="date"
              className="bg-white text-black px-3 py-2 rounded"
            />
          </div>

          <button className="mt-6 w-full bg-blue-600 py-3 rounded font-medium">
            Send a Message
          </button>
        </div>
      </div>
    </section>
  );
}