import React from "react";
import FoodCard from "../Reuseable/FoodCard";

export default function OrderTab({ item }) {

    console.log(item);
    

  return (
    <div className="grid lg:grid-cols-3 gap-5">
      {item.map((data) => (
        <FoodCard key={data._id} item={item}></FoodCard>
      ))}
    </div>


  );

}
