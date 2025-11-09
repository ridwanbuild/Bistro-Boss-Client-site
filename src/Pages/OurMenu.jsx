import React from "react";
import { Helmet } from "react-helmet";
import SectionBanner from "../Component/Reuseable/SectionBanner";
import BannerImg from "../assets/menu/banner3.jpg";
import Menu_Section_all from "../Component/OurMenu/Menu_Section_all";

export default function OurMenu() {
  return (
    <div>
      <Helmet>
        <title>Bistro | Our Menu</title>
      </Helmet>

      <div className="pt-16">

        <SectionBanner
          title={"OUR MENU"}
          description={"Would you like to try a dish?"}
          backgroundImage={BannerImg}
          
        ></SectionBanner>

      </div>

      <Menu_Section_all></Menu_Section_all>

      
    </div>
  );
}
