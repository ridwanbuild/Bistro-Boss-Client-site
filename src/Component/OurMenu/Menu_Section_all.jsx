import React from "react";

import SaladImg from "../../assets/menu/salad-bg.jpg";
import dessertImg from "../../assets/menu/dessert-bg.jpeg";
import pizzaImg from "../../assets/menu/pizza-bg.jpg";
import soupImg from "../../assets/menu/soup-bg.jpg";

import useMenu from "../../Hook/useMenu";
import SectionTitle from "../Reuseable/SectionTitle";
import SectionBanner from "../Reuseable/SectionBanner";
import Menu_Category from "./Menu_Category";

export default function Menu_Section_all() {
  const [menu] = useMenu();

  const offered = menu.filter((item) => item.category === "offered");
  const dessert = menu.filter((item) => item.category === "dessert");
  const pizza = menu.filter((item) => item.category === "pizza");
  const salad = menu.filter((item) => item.category === "salad");
  const soup = menu.filter((item) => item.category === "soup");

  return (
    <div className="container m-auto px-4">
      {/* title  */}

      <div>
        <SectionTitle
          subHeading={"--- Don't miss ---"}
          heading={"TODAY'S OFFER"}
        ></SectionTitle>
      </div>

      <div>

        <Menu_Category items={offered}></Menu_Category>
        <Menu_Category
          title={"Dessert"}
          coverImg={dessertImg}
          items={dessert}
        ></Menu_Category>

        <Menu_Category
          coverImg={pizzaImg}
          title={"Pizza"}
          items={pizza}
        ></Menu_Category>

        <Menu_Category
          coverImg={SaladImg}
          title={"Salad"}
          items={salad}
        ></Menu_Category>

        <Menu_Category
          coverImg={soupImg}
          title={"Soup"}
          items={soup}
        ></Menu_Category>

      </div>


    </div>
  );
}
