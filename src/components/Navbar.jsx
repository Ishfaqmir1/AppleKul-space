import React from 'react'
import logo from "../assets/logo.png";
import { useState } from 'react'
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
  <nav className='fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50 '>
    <div className='max-w-7xl mx-auto px-6'>
<div className='flex justify-between items-center h-16 '>
    {/* Logo */}
<div className='w-30 h-auto'>
<img src={logo} alt="logo" />
</div>
  {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {["Home", "About", "Services", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-700 font-medium hover:text-indigo-600 transition"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href={"https://www.applekul.com/hospital"} target="blank"
              className="px-4 py-2 rounded-full bg-green-700 text-white hover:bg-indigo-700 transition"
            >
              Book Orchard Doctor
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="flex flex-col px-6 py-4 space-y-4">
            {["Home", "About", "services", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="text-gray-700 font-medium hover:text-indigo-600 transition"
              >
                {item}
              </a>
            ))}

            <a
              href="#contact"
              className="inline-block text-center px-4 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Book Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;