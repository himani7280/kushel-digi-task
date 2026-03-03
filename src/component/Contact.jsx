

import React, { useState } from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState("address");
  const [result, setResult] = useState("");

  
  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");

    const formData = new FormData(event.target);
    formData.append("access_key", "11017977-e858-4b34-a1e1-c0cad947636c"); 
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Form Submitted Successfully");
        event.target.reset();
      } else {
        setResult(data.message || "Error submitting form");
      }
    } catch (error) {
      console.log(error);
      setResult("Something went wrong. Try again later.");
    }
  };

  return (
    <section id="contact" className="bg-[#f5f6f7] py-28 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-24">
        
            <div>
          <h2 className="text-3xl font-semibold text-gray-800">Contact Us</h2>
          <p className="text-gray-500 mt-3 mb-12 text-lg">
            Please complete the below form. We will get in touch with you.
          </p>

          <form className="space-y-8" onSubmit={onSubmit}>
                     <div className="grid md:grid-cols-2 gap-8">
              <input
                type="text"
                name="name"
                placeholder="Name*"
                required
                className="bg-[#eef1f4] h-14 px-5 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number*"
                required
                className="bg-[#eef1f4] h-14 px-5 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

                    <div className="grid md:grid-cols-2 gap-8">
              <input
                type="email"
                name="email"
                placeholder="Email Address*"
                required
                className="bg-[#eef1f4] h-14 px-5 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
              />
              <input
                type="text"
                name="location"
                placeholder="Location"
                className="bg-[#eef1f4] h-14 px-5 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

                    <input
              type="text"
              name="business"
              placeholder="Business Name"
              className="w-full bg-[#eef1f4] h-14 px-5 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
            />            
            <textarea
              name="message"
              rows="6"
              placeholder="Message"
              className="w-full bg-[#eef1f4] px-5 py-4 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
            ></textarea>

                      <button
              type="submit"
              className="mt-6 bg-[#3f7fbf] hover:bg-[#356fa7] text-white px-16 py-4 rounded-sm text-lg transition"
            >
              Submit →
            </button>
            {result && <p className="mt-2 text-gray-700">{result}</p>}
          </form>
        </div>
     
        <div>
                 <div className="flex gap-14 border-b border-gray-300 mb-14">
            <button
              onClick={() => setActiveTab("address")}
              className={`pb-3 text-xl ${
                activeTab === "address"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-700"
              }`}
            >
              Address
            </button>

            <button
              onClick={() => setActiveTab("map")}
              className={`pb-3 text-xl ${
                activeTab === "map"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-700"
              }`}
            >
              Google Maps
            </button>
          </div>

          {activeTab === "address" && (
            <div className="space-y-16">
          
              <div className="flex gap-8 items-start">
                <div className="w-24 h-24 bg-white rounded-[45%] shadow-md flex items-center justify-center">
                  <FaMapMarkerAlt className="text-blue-600 text-3xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">
                    OUR LOCATION
                  </h4>
                  <p className="text-gray-600 mt-3">
                    G-9, First Floor, Sector 63, Noida
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-8 items-start">
                <div className="w-24 h-24 bg-white rounded-[45%] shadow-md flex items-center justify-center">
                  <FaEnvelope className="text-blue-600 text-3xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">
                    SEND US MAIL
                  </h4>
                  <p className="text-gray-600 mt-3">
                    info@kusheldigi.com
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-8 items-start">
                <div className="w-24 h-24 bg-white rounded-[45%] shadow-md flex items-center justify-center">
                  <FaPhoneAlt className="text-blue-600 text-3xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">
                    CALL US
                  </h4>
                  <p className="text-gray-600 mt-3">
                    +91 9045301702
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "map" && (
            <div className="w-full h-[400px] bg-white rounded-md shadow-md flex items-center justify-center text-gray-500">
              Google Map Embed Here
            </div>
          )}
        </div>
      </div>
    </section>
  );
}



// import React, { useState } from "react";
// import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

// export default function ContactSection() {
//   const [activeTab, setActiveTab] = useState("address");

//   return (
//     <section id="contact" className="bg-[#f5f6f7] py-28">
//       <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-24">
        
//         {/* LEFT SIDE */}
//         <div>
//           <h2 className="text-3xl font-semibold text-gray-800">
//             Contact Us
//           </h2>

//           <p className="text-gray-500 mt-3 mb-12 text-lg">
//             Please Complete The Below Form. We Will Get In Touch With You
//           </p>

//           <form className="space-y-8">
            
//             {/* Row 1 */}
//             <div className="grid md:grid-cols-2 gap-8">
//               <input
//                 type="text"
//                 placeholder="Name*"
//                 className="bg-[#eef1f4] h-14 px-5 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
//               />
//               <input
//                 type="text"
//                 placeholder="Phone Number*"
//                 className="bg-[#eef1f4] h-14 px-5 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
//               />
//             </div>

//             {/* Row 2 */}
//             <div className="grid md:grid-cols-2 gap-8">
//               <input
//                 type="email"
//                 placeholder="Email Address*"
//                 className="bg-[#eef1f4] h-14 px-5 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
//               />
//               <input
//                 type="text"
//                 placeholder="Location"
//                 className="bg-[#eef1f4] h-14 px-5 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
//               />
//             </div>

//             {/* Business */}
//             <input
//               type="text"
//               placeholder="Business Name"
//               className="w-full bg-[#eef1f4] h-14 px-5 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
//             />

//             {/* Message */}
//             <textarea
//               rows="6"
//               placeholder="Message"
//               className="w-full bg-[#eef1f4] px-5 py-4 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
//             />

//             {/* Fake Recaptcha UI */}
//             <div className="w-[340px] h-20 bg-white rounded-md shadow-sm flex items-center px-5">
//               <div className="w-6 h-6 border-2 border-gray-400 mr-4"></div>
//               <span className="text-gray-700">I’m Not A Robot</span>
//             </div>

//             {/* Submit Button */}
//             <button className="mt-6 bg-[#3f7fbf] hover:bg-[#356fa7] text-white px-16 py-4 rounded-sm text-lg transition">
//               Submit →
//             </button>
//           </form>
//         </div>

//         {/* RIGHT SIDE */}
//         <div>
          
//           {/* Tabs */}
//           <div className="flex gap-14 border-b border-gray-300 mb-14">
//             <button
//               onClick={() => setActiveTab("address")}
//               className={`pb-3 text-xl ${
//                 activeTab === "address"
//                   ? "text-blue-600 border-b-2 border-blue-600"
//                   : "text-gray-700"
//               }`}
//             >
//               Address
//             </button>

//             <button
//               onClick={() => setActiveTab("map")}
//               className={`pb-3 text-xl ${
//                 activeTab === "map"
//                   ? "text-blue-600 border-b-2 border-blue-600"
//                   : "text-gray-700"
//               }`}
//             >
//               Google Maps
//             </button>
//           </div>

//           {activeTab === "address" && (
//             <div className="space-y-16">
              
//               {/* LOCATION */}
//               <div className="flex gap-8 items-start">
//                 <div className="w-24 h-24 bg-white rounded-[45%] shadow-md flex items-center justify-center">
//                   <FaMapMarkerAlt className="text-blue-600 text-3xl" />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-800 text-lg">
//                     OUR LOCATION
//                   </h4>
//                   <p className="text-gray-600 mt-3">
//                     G-9,First Floor, Sector 63, Noida
//                   </p>
//                 </div>
//               </div>

//               {/* EMAIL */}
//               <div className="flex gap-8 items-start">
//                 <div className="w-24 h-24 bg-white rounded-[45%] shadow-md flex items-center justify-center">
//                   <FaEnvelope className="text-blue-600 text-3xl" />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-800 text-lg">
//                     SEND US MAIL
//                   </h4>
//                   <p className="text-gray-600 mt-3">
//                     info@kusheldigi.com
//                   </p>
//                 </div>
//               </div>

//               {/* PHONE */}
//               <div className="flex gap-8 items-start">
//                 <div className="w-24 h-24 bg-white rounded-[45%] shadow-md flex items-center justify-center">
//                   <FaPhoneAlt className="text-blue-600 text-3xl" />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-800 text-lg">
//                     CALL US
//                   </h4>
//                   <p className="text-gray-600 mt-3">
//                     +91 9045301702
//                   </p>
//                 </div>
//               </div>

//             </div>
//           )}

//           {activeTab === "map" && (
//             <div className="w-full h-[400px] bg-white rounded-md shadow-md flex items-center justify-center text-gray-500">
//               Google Map Embed Here
//             </div>
//           )}
//         </div>

//       </div>
//     </section>
//   );
// }
