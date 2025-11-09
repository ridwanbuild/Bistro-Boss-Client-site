import React from "react";
import SectionBanner from "../Reuseable/SectionBanner";
import Menu_item from "../Reuseable/Menu_item";

export default function Menu_Category({ items, title, coverImg }) {
  return (
    <div>
      {coverImg && (
        <SectionBanner
          backgroundImage={coverImg}
          title={`${title}`}
          
        ></SectionBanner>
      )}

      <div className="container gap-5 grid lg:grid-cols-2 m-auto lg:py-16 py-10">
        {items.map((item) => (
          <Menu_item key={item._id} item={item}></Menu_item>
        ))}
      </div>
    </div>
  );
}
