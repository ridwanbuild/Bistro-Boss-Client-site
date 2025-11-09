import React, { useState } from "react";
import SectionBanner from "../Component/Reuseable/SectionBanner";
import CoverImg from "../../src/assets/Order/Order.jpg";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import useMenu from "../Hook/useMenu";
import FoodCard from "../Component/Reuseable/FoodCard";

export default function Order() {
  const [tabIndex, setTabIndex] = useState(0);
  const [menu] = useMenu();

  const offered = menu.filter((item) => item.category === "offered");
  const dessert = menu.filter((item) => item.category === "dessert");
  const pizza = menu.filter((item) => item.category === "pizza");
  const salad = menu.filter((item) => item.category === "salad");
  const soup = menu.filter((item) => item.category === "soup");

  


  return (
    <div>
      {/* cover image */}

      <div className="pt-16">
        <SectionBanner
        backgroundImage={CoverImg}
        title={"Would you like to try a dish?"}
      />
      </div>

      <div className="container m-auto  lg:py-16 py-10 text-sm px-4">

        <Tabs defaultIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
          
          <TabList className={`font-semibold border-0 border-b-1 border-gray-400`}>
            <Tab >Offered</Tab>
            <Tab>Dessert</Tab>
            <Tab>Pizza</Tab>
            <Tab>Salad</Tab>
            <Tab>Soup</Tab>
          </TabList>

          <TabPanel >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {offered.map((item) => (
                <FoodCard key={item._id || item.name} item={item} />
              ))}
            </div>
          </TabPanel>

          <TabPanel>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {dessert.map((item) => (
                <FoodCard key={item._id || item.name} item={item} />
              ))}
            </div>
          </TabPanel>

          <TabPanel>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {pizza.map((item) => (
                <FoodCard key={item._id || item.name} item={item} />
              ))}
            </div>
          </TabPanel>

          <TabPanel>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {salad.map((item) => (
                <FoodCard key={item._id || item.name} item={item} />
              ))}
            </div>
          </TabPanel>

          <TabPanel>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {soup.map((item) => (
                <FoodCard key={item._id || item.name} item={item} />
              ))}
            </div>
          </TabPanel>
          
        </Tabs>
      </div>
    </div>
  );
}
