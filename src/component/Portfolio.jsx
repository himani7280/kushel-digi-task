import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative bg-[#f3f3f3] py-24 overflow-x-hidden">
      
         <h1 className="absolute text-center top-4 items-center justify-center text-[120px]  right-32 font-bold text-gray-200 opacity-60 select-none pointer-events-none">
        OUR PORTFOLIO
      </h1>

          <div className="text-center relative z-10 mt-24">
        <h2 className="text-4xl font-semibold tracking-[6px] text-gray-700">
          OUR PORTFOLIO
        </h2>
        <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
          We design project designed with passion on time,
          within budget of full value
        </p>
      </div>

       <div className="relative mt-20 max-w-7xl mx-auto px-6">
      
        <button className="absolute left-0 top-1/2 -translate-y-1/2 bg-white w-12 h-12 rounded-full shadow flex items-center justify-center">
          <FaArrowLeft />
        </button>

     
        <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-white w-12 h-12 rounded-full shadow flex items-center justify-center">
          <FaArrowRight />
        </button>

        <div className="grid md:grid-cols-2 gap-10">
          
   
          <div className="bg-white shadow-md">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
                alt=""
                className="w-full h-[350px] object-cover"
              />

            
              <div className="absolute bottom-[-25px] right-6 bg-blue-500 w-20 h-20 2-50 rounded-full flex items-center justify-center text-white shadow-lg">
                <FaArrowRight size={22} />
              </div>
            </div>

            <div className="p-6 mt-8">
              <h3 className="text-2xl font-semibold text-gray-700">
                www.2ndAmendment.com
              </h3>
              <p className="text-gray-500 mt-2 text-lg">
                Lorem Ipsum is simply dummy
              </p>
            </div>
          </div>

    
          <div className="bg-white shadow-md">
            <div className="relative">
              <img
                  src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
                alt=""
                className="w-full h-[350px] object-cover"
              />

              <div className="absolute bottom-[-25px] right-6 bg-blue-500 w-20 h-20 2-50 rounded-full flex items-center justify-center text-white shadow-lg">
                <FaArrowRight size={22} />
              </div>
            </div>

            <div className="p-6 mt-8">
              <h3 className="text-2xl font-semibold text-gray-700">
                www.kickeez.com
              </h3>
              <p className="text-gray-500 mt-2 text-lg">
                Lorem Ipsum is simply dummy
              </p>
            </div>
          </div>

        </div>
      </div>


      <div className="flex justify-center gap-3 mt-16">
        <div className="w-4 h-4 rounded-full bg-blue-500"></div>
        <div className="w-4 h-4 rounded-full border border-blue-500"></div>
        <div className="w-4 h-4 rounded-full border border-blue-500"></div>
        <div className="w-4 h-4 rounded-full border border-blue-500"></div>
      </div>

  
      <div className="flex justify-center mt-12">
        <button className="bg-blue-500 text-white px-14 py-5 text-lg rounded shadow-md flex items-center gap-3">
          Let’s Get Together <FaArrowRight />
        </button>
      </div>
    </section>
  );
}