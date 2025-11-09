import React from 'react';
// Assuming you might use react-icons for the send button
import { FaPaperPlane } from 'react-icons/fa'; 

const ContactForm = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Sub-heading and Heading */}
        {/* You could replace this with your existing <SectionTitle /> component */}
        <div className="text-center mb-12">
          <p className="text-xl text-[#D4AF5F] font-semibold italic mb-2">---Send Us a Message---</p>
          <h2 className="text-4xl font-extrabold text-gray-800 uppercase">CONTACT FORM</h2>
          <div className="mx-auto w-24 h-1 bg-gray-300 mt-4"></div> {/* Decorative line */}
        </div>

        {/* Contact Form Container */}
        <div className="bg-gray-50 p-8 rounded-lg shadow-md">
          <form className="space-y-6">
            {/* Name and Email fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                  Name*
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  className="appearance-none border border-gray-300 rounded w-full py-3 px-4 text-gray-700  outline-none focus:border-[#D4AF5F]"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                  Email*
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  className="appearance-none border border-gray-300 rounded w-full py-3 px-4 text-gray-700  outline-none focus:border-[#D4AF5F]]"
                  required
                />
              </div>
            </div>

            {/* Phone field */}
            <div>
              <label htmlFor="phone" className="block text-gray-700 text-sm font-bold mb-2">
                Phone*
              </label>
              <input
                type="tel" // Use type="tel" for phone numbers
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                className="appearance-none border border-gray-300 rounded w-full py-3 px-4 text-gray-700  outline-none focus:border-[#D4AF5F]"
                required
              />
            </div>

            {/* Message field */}
            <div>
              <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">
                Message*
              </label>
              <textarea
                id="message"
                name="message"
                rows="6" // Adjust rows for desired height
                placeholder="Write your message here"
                className=" appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-[#D4AF5F] resize-y" // resize-y allows vertical resizing
                required
              ></textarea>
            </div>

            {/* Send Message Button */}
            <div className="text-center mt-8">
              <button
                type="submit"
                className="bg-[#b18016] hover:bg-[#b3821a] text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 flex items-center justify-center mx-auto space-x-2"
              >
                <span>Send Message</span>
                <FaPaperPlane /> {/* Icon from react-icons */}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;