import React, { useEffect, useState } from "react";
import SectionBanner from "../Reuseable/SectionBanner";
import BgImg from "../../assets/home/chef-service.jpg";
import SectionTitle from "../Reuseable/SectionTitle";
import useMenu from "../../Hook/useMenu";
import Menu_item from "../Reuseable/Menu_item";

export default function PopularMenu() {
  const [menu] = useMenu();
  
  const popular = menu.filter((item) => item.category === "popular");

  return (
    <div>
      <SectionBanner
        backgroundImage={BgImg}
        title={"Bistro Boss"}
        description={
          "At Bistro Boss, we believe great food begins with passion and ends with a memorable experience. Our chefs craft each dish with care, using only the freshest ingredients to delight your taste buds"
        }
      ></SectionBanner>

      <div>
        <SectionTitle
          subHeading={"--- Check it out ---"}
          heading={"POPULAR MENU"}
        ></SectionTitle>
      </div>


      <div className="container grid lg:grid-cols-2 m-auto lg:py-16 py-10">
        {popular.map((item) => (
          <Menu_item key={item._id} item={item}></Menu_item>
        ))}
      </div>

      
    </div>
  );
}
