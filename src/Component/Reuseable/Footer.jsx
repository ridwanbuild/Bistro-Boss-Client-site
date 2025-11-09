import React from 'react';
// Assuming you use react-icons. Install it with: npm install react-icons
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    // Main container for the entire footer section
    <footer className="bg-[#1e293b] text-white"> 
      
      {/* Top section: Contact Us and Follow Us */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Contact Us Section */}
          <div className='  flex flex-col lg:items-start '>
            
            <h3 className="text-xl font-bold mb-4 uppercase ">
              CONTACT US
            </h3>

            <div className="space-y-1 text-gray-300  lg:text-start">
              <p>123 ABS Street, Uni 21, Bangladesh</p>
              <p>+88 123456789</p>
              {/* Mon - Fri */}
              <p>
                <span className="font-semibold">Mon - Fri:</span> 08:00 - 22:00
              </p>
              {/* Sat - Sun */}
              <p>
                <span className="font-semibold">Sat - Sun:</span> 10:00 - 23:00
              </p>
            </div>

          </div>

          {/* Follow Us Section */}
          <div className='flex flex-col items-start'>

            <h3 className="text-xl font-bold mb-4 uppercase ">
              FOLLOW US
            </h3>
            <p className="text-gray-300 mb-2">Join us on social media</p>
            
            {/* Social Media Icons */}
            <div className="flex  lg:justify-center  space-x-3 text-2xl">
              {/* Facebook Icon */}
              <a href="#" className="text-white hover:text-gray-400 transition-colors">
                <FaFacebook />
              </a>
              {/* Instagram Icon */}
              <a href="#" className="text-white hover:text-gray-400 transition-colors">
                <FaInstagram />
              </a>
              {/* Twitter Icon */}
              <a href="#" className="text-white hover:text-gray-400 transition-colors">
                <FaTwitter />
              </a>
            </div>

          </div>

          <div className=''>
            <h2 className='text-xl font-bold mb-4 uppercase '>Subscribe</h2>

            <input placeholder='Enter your' className='py-2 px-2 text-gray-900 border-none outline-none' type="text" />
            <button className='bg-gray-200 px-4 text-gray-900 py-2 font-semibold'>Submit</button>

          </div>



        </div>
      </div>
      
      {/* --- */}

      {/* Copyright Bar */}
      <div className="bg-black py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-400">
            Copyright © CulinaryCloud. All rights reserved.
          </p>
        </div>
      </div>
      
    </footer>
  );
};

export default Footer;
