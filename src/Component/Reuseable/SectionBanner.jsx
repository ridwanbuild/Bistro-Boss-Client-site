import React from "react";

export default function SectionBanner({ title, description, backgroundImage }) {

  
  return (
    <div>
      <section 
        className="bg-cover mb-10 bg-center py-20 px-5"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="bg-[#1d1c1c79]  text-white bg-opacity-90 text-center max-w-4xl mx-auto p-10 rounded shadow">
          <h2 className="text-3xl font-normal uppercase mb-2">{title}</h2>
          <p className="text-white">{description}</p>
        </div>

      </section>

    </div>

  );
}
