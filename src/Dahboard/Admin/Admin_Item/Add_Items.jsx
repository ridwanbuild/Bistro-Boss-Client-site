import React from "react";
import SectionTitle from "../../../Component/Reuseable/SectionTitle";
import useAxiosPublic from "../../../Hook/useAxiosPublic";
import useAxiosSecure from "../../../Hook/useAxiosSecure";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

const image_hosting_key = import.meta.env.VITE_IMAGE_HOSTING;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;

export default function Add_Items() {
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate()

  const handlerAddItem = async (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const recipe = form.recipe.value;
    const category = form.category.value;
    const price = form.price.value;
    const details = form.details.value;
    const imageFile = form.imageFile.files[0];

    console.log("add item from here", {
      name,
      recipe,
      category,
      price,
      details,
      imageFile,
    });

    // ready for image host
    const formData = new FormData();
    formData.append("image", imageFile);
    try {
      // hosting the image file on the imgbb
      const resImage = await axiosPublic.post(image_hosting_api, formData);
      const imageUrl = resImage.data?.data?.url;
      console.log("Image uploaded to imgbb", imageUrl);

      const menuItem = {
        name: name,
        recipe: recipe,
        image: imageUrl,
        category: category,
        price: price,
        recipeDetails: details,
      };


      

      // send to data on the server
      const menuRes = await axiosSecure.post("/menu", menuItem);
      if (menuRes.data.insertedId) {
        toast.success("Successfully added your menu");
        console.log("response server --->", menuRes.data);
      }
    } catch (error) {
      console.log(error);
    }

    form.reset();
    navigate("/dashboard/manage-item")

  };

  return (
    <div>
      <div>
        <SectionTitle
          subHeading={"---What's new?---"}
          heading={"ADD AN ITEM"}
        ></SectionTitle>
      </div>

      <div class=" max-w-3xl m-auto bg-gray-100 p-3 rounded-lg shadow-md">
        <form onSubmit={handlerAddItem} class="space-y-4">
          {/* <!-- Recipe Name --> */}
          <div className="grid lg:grid-cols-2 gap-5">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700">
                Name*
              </label>

              <input
                type="text"
                name="name"
                id="name"
                placeholder="name"
                class="mt-1 block w-full border border-gray-300 rounded-md p-2 "
              />
            </div>

            {/* recipe */}
            <div>
              <label
                for="recipe"
                class="block text-sm font-medium text-gray-700"
              >
                Recipe name*
              </label>

              <input
                type="text"
                name="recipe"
                id="recipe"
                placeholder="recipe name"
                class="mt-1 block w-full border border-gray-300 rounded-md p-2 "
              />
            </div>
          </div>

          {/* <!-- Category and Price --> */}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                for="category"
                class="block text-sm font-medium text-gray-700"
              >
                Category*
              </label>

              <select name="category" defaultValue="select" className="select">

                <option value="select" disabled>
                  Select
                </option>
                

                <option value="offered">Offered</option>
                <option value="salad">Salad</option>
                <option value="pizza">Pizza</option>
                <option value="soup">Soup</option>
                <option value="dessert">Dessert</option>
                

              </select>
            </div>
            <div>
              <label
                for="price"
                class="block text-sm font-medium text-gray-700"
              >
                Price*
              </label>
              <input
                type="text"
                id="price"
                name="price"
                placeholder="Price"
                class="mt-1 block w-full border border-gray-300 rounded-md p-2 "
              />
            </div>
          </div>

          {/* <!-- Recipe Details --> */}
          <div>
            <label
              for="details"
              class="block text-sm font-medium text-gray-700"
            >
              Recipe Details*
            </label>
            <textarea
              id="details"
              rows="4"
              name="details"
              placeholder="Recipe Details"
              class="mt-1 block w-full border border-gray-300 rounded-md p-2 "
            ></textarea>
          </div>

          {/* <!-- File Upload --> */}
          <div class="flex items-center space-x-4">
            <input name="imageFile" type="file" className="file-input " />
          </div>

          {/* <!-- Submit Button --> */}
          <button
            type="submit"
            class="bg-yellow-700 w-full text-center hover:bg-yellow-800 text-white font-semibold py-2 px-4 rounded-md  items-center"
          >
            Add Item 🍽️
          </button>
        </form>
      </div>
    </div>
  );
}
