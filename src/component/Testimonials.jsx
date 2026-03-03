import { FaArrowLeft, FaArrowRight, FaPlay } from "react-icons/fa";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#e9f0f7] py-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6">

      
        <div className="text-center mb-16">
          <p className="tracking-[4px] text-gray-500 text-sm uppercase">
            Testimonials
          </p>
          <h2 className="text-4xl font-semibold text-gray-700 mt-4">
            OUR HAPPY CLIENT SAY
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-6 mb-8">
              
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt=""
                className="w-28 h-28 rounded-full object-cover shadow-md"
              />

              <div className="flex gap-4">
                <button className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-white">
                  <FaArrowLeft size={14} />
                </button>

                <button className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                  <FaArrowRight size={14} />
                </button>
              </div>
            </div>

         
            <p className="text-gray-600 text-lg leading-relaxed">
              Lorem ipsum is simply dummy text of the printing & Typesetting
              industry. lorem ipsum has been the industry’s standard dummy text
              ever since the 1500s, an unknown printer took a gallery.
            </p>

            {/* Name */}
            <h3 className="text-3xl font-semibold text-gray-800 mt-8">
              Harriet Mitchell
            </h3>

            <p className="text-gray-500 text-lg">
              Director of inbrew
            </p>

         
            <div className="flex gap-3 mt-6">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <div className="w-3 h-3 rounded-full bg-gray-300"></div>
              <div className="w-3 h-3 rounded-full bg-gray-300"></div>
              <div className="w-3 h-3 rounded-full bg-gray-300"></div>
            </div>
          </div>

                 <div className="relative">

            <div className="rounded-tr-[80px] overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
                alt=""
                className="w-full h-[420px] object-cover brightness-75"
              />
            </div>
                   <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow-md">
                <FaPlay className="text-gray-700 ml-1" />
              </div>
            </div>

                      <div className="flex justify-center gap-3 mt-6">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <div className="w-3 h-3 rounded-full bg-gray-300"></div>
              <div className="w-3 h-3 rounded-full bg-gray-300"></div>
              <div className="w-3 h-3 rounded-full bg-gray-300"></div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}