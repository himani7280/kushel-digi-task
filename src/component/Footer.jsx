import { ImageOff } from "lucide-react";
import React from "react";
import logo from "../assets/logo.svg"
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaTwitter,
  FaYoutube,
  FaBasketballBall,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#082b57] text-white pt-14 pb-10 relative overflow-x-hidden">
      {/* Background Pattern image*/}
      <div className="absolute inset-0 opacity-10 bg-[url('https://in.images.search.yahoo.com/search/images;_ylt=Awrx.NBp5qVpTQIAQ_a7HAx.;_ylu=Y29sbwNzZzMEcG9zAzIEdnRpZAMEc2VjA3Ny?type=E210IN826G0&p=pattern+word+map+image&fr=mcafee&imgurl=https%3A%2F%2Fwww.bing.com%2Fimages%2Fsearch%3Fview%3DdetailV2%26ccid%3DRpyin9cR%26id%3DD1D2063D8A06972ACDCD25D44D8859B8F1A7EA01%26thid%3DOIP.Rpyin9cRnxxvBDsJtdhkQAAAAA%26mediaurl%3Dhttps%3A%2F%2Fwww.shutterstock.com%2Fimage-vector%2Fmodern-futuristic-word-map-commuinication-260nw-2321370841.jpg%26exph%3D280%26expw%3D452%26q%3Dpattern%2520word%2520map%2520image%26ck%3D384D4AE8934039894C76CB0F8BA27DAB%26idpp%3Drc%26idpview%3Dsingleimage%26form%3Drc2idp&name=pattern+word+map+image3&turl=https%3A%2F%2Fsp.yimg.com%2Fib%2Fth%2Fid%2FOIP.Rpyin9cRnxxvBDsJtdhkQAAAAA%3Fpid%3DApi%26w%3D148%26h%3D148%26c%3D7%26dpr%3D2%26rs%3D1&tt=pattern+word+map+image3&sigit=gd5VQHubP.oa&sigi=3Uyc_otzlJ1C&sign=T02UpOf6u3EM&sigt=T02UpOf6u3EM )] bg-cover bg-center"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
               <div className="flex flex-col md:flex-row justify-between items-center border-b border-white/20 pb-8 gap-8">

                   <div className="flex items-center gap-4">
          
              <div className="flex-shrink-0">
                        <img 
                          src={logo} 
                          alt="Kushel Digi" 
                          className="h-14 w-auto"
                        />
                      </div>
          </div>

            <div className="flex items-center gap-3">
            <div className="border border-white rounded-full p-3">
              <FaMapMarkerAlt />
            </div>
            <p>G-9, First Floor, Sector 63, Noida</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="border border-white rounded-full p-3">
              <FaEnvelope />
            </div>
            <p>Shubham@Kusheldigi.Com</p>
          </div>

                  <div className="flex items-center gap-3">
            <div className="border border-white rounded-full p-3">
              <FaPhoneAlt />
            </div>
            <p>9045301702</p>
          </div>
        </div>

            <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-6">

                    <div>
            <p className="text-gray-300">
              © 2023 Kusheldigi. All Rights Reserved.
            </p>

            <div className="flex gap-3 mt-3 text-gray-300">
              <a href="#" className="hover:text-white">About Us</a>
              <span>|</span>
              <a href="#" className="hover:text-white">Insights</a>
              <span>|</span>
              <a href="#" className="hover:text-white">Blog</a>
              <span>|</span>
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <span>|</span>
              <a href="#" className="hover:text-white">Sitemap</a>
            </div>
          </div>
          <div className="text-center">
            <p className="mb-3 text-gray-300">Follow Us On</p>
            <div className="flex gap-5 text-lg">
              <FaBasketballBall className="cursor-pointer hover:text-blue-400" />
              <FaFacebookF className="cursor-pointer hover:text-blue-500" />
              <FaInstagram className="cursor-pointer hover:text-pink-500" />
              <FaLinkedinIn className="cursor-pointer hover:text-blue-400" />
              <FaPinterestP className="cursor-pointer hover:text-red-500" />
              <FaTwitter className="cursor-pointer hover:text-sky-400" />
              <FaYoutube className="cursor-pointer hover:text-red-600" />
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;