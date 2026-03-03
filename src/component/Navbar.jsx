
import { useState } from "react";
import logo from "../assets/logo.svg";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleClose = () => setOpen(false);

  return (
    <nav className="  bg-white shadow-sm fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
                 <img 
          src={logo} 
          alt="Kushel Digi" 
          className="h-8 sm:h-10 md:h-12 w-auto"
        />
        <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <li>
            <a href="#about" className="hover:text-blue-600">ABOUT US</a>
          </li>
          <li>
            <a href="#services" className="hover:text-blue-600">SERVICES</a>
          </li>
          <li>
            <a href="#portfolio" className="hover:text-blue-600">OUR PORTFOLIO</a>
          </li>
          <li>
            <a href="#testimonials" className="hover:text-blue-600">TESTIMONIALS</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-600">CONTACT US</a>
          </li>
        </ul>

           <button className="hidden md:block bg-blue-600 text-white px-6 py-2 rounded shadow">
          CALL NOW : 9045301702
        </button>

                <button 
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

         <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-md transition-all duration-300 ${
        open ? "max-h-96 py-6" : "max-h-0 overflow-hidden"
      }`}>
        <ul className="flex flex-col items-center gap-4 text-gray-700 font-medium">
          <li>
            <a href="#about" onClick={handleClose}>ABOUT US</a>
          </li>
          <li>
            <a href="#services" onClick={handleClose}>SERVICES</a>
          </li>
          <li>
            <a href="#portfolio" onClick={handleClose}>OUR PORTFOLIO</a>
          </li>
          <li>
            <a href="#testimonials" onClick={handleClose}>TESTIMONIALS</a>
          </li>
          <li>
            <a href="#contact" onClick={handleClose}>CONTACT US</a>
          </li>
        </ul>

        <button className="mt-4 mx-auto block bg-blue-600 text-white px-6 py-2 rounded shadow">
          CALL NOW : 9045301702
        </button>
      </div>
    </nav>
  );
}