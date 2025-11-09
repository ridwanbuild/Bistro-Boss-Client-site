import React from "react";
import { Helmet } from "react-helmet";
import SectionBanner from "../Component/Reuseable/SectionBanner";
import CoverImg from "../assets/contact/banner.jpg";
import SectionTitle from "../Component/Reuseable/SectionTitle";
// FIX: Import MdAccessTimeFilled from 'react-icons/md' instead of 'react-icons/fa'
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { MdAccessTimeFilled } from "react-icons/md"; // Corrected import
import ContactForm from "../Component/Contact/ContactForm";

export default function Contact() {

  const CardData = [
    {
      icon: <FaPhoneAlt />,
      title: "PHONE",
      details: "+38 (012) 34 56 789",
      bgColor: "bg-[#D4AF5F]", // Warm, mustard-like color for the top bar
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "ADDRESS",
      details: "+38 (012) 34 56 789", // Using the same placeholder details as the image
      bgColor: "bg-[#D4AF5F]",
    },
    {
      // The icon is now correctly imported and used
      icon: <MdAccessTimeFilled />, 
      title: "WORKING HOURS",
      details: (
        <>
          <p>Mon - Fri: 08:00 - 22:00</p>
          <p>Sat - Sun: 10:00 - 23:00</p>
        </>
      ),
      bgColor: "bg-[#D4AF5F]",
    },
  ];


  return (
    <div>
      <Helmet>
        <title>Bistro | Contact</title>
      </Helmet>

      <div className="pt-16">
        <SectionBanner
          backgroundImage={CoverImg}
          title={"Contact Us"}
        ></SectionBanner>
      </div>

      <SectionTitle
        subHeading={"---Visit Us---"}
        heading={"Our locations"}
      ></SectionTitle>

      {/* --- */}

      {/* Contact Info Cards Section */}
      <section className="pb-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {CardData.map((card, index) => (
              <div 
                key={index} 
                className="border border-gray-200 rounded-lg shadow-sm overflow-hidden transition-all duration-300 hover:shadow-xl"
              >
                {/* Top Bar with Icon */}
                <div className={`${card.bgColor} py-3 flex items-center justify-center text-white text-3xl`}>
                  {card.icon}
                </div>

                {/* Content Area */}
                <div className="bg-gray-50 p-6 text-center h-full">
                  <h3 className="text-lg font-bold text-gray-800 mb-3">
                    {card.title}
                  </h3>
                  <div className="text-sm font-semibold text-gray-600 space-y-1">
                    {card.details}
                  </div>
                </div>



              </div>
            ))}
          </div>
        </div>
      </section>
      {/* --- */}


                <ContactForm></ContactForm>



    </div>
  );
}