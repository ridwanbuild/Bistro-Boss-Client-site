import React from "react";

export default function Menu_item({ item }) {
  const { name, image, recipe, recipeDetails, price } = item;

  return (
    <div className="border border-gray-200 rounded-md px-4  p-4">

     <div className="flex items-center gap-5">
       {/* Icon/Image Placeholder */}
       
      <div className="w-14 h-14 ">
        {image && (
          <img
            src={image}
            alt={name}
            className="w-full 
        rounded-se-full
        rounded-br-full 
        rounded-bl-full 
        h-full object-cover"
          />
        )}
      </div>

      {/* Text Content */}
      <div className="flex-1">
        <div className="flex justify-between items-center">

          <div>
            <h3 className="text-sm  font-semibold uppercase tracking-wide">
            {name}
          </h3>

          <h4 className="text-sm font-normal uppercase tracking-wide">
            {recipe}
          </h4>
          </div>

          <span className="text-amber-500 font-semibold">${price}</span>

        </div>
        
        <p className="text-sm text-gray-500 mt-1">{recipeDetails}</p>

      </div>

     </div>

    </div>
  );
}
