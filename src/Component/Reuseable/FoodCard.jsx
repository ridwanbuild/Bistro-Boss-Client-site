import React, { useContext } from "react";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import Swal from "sweetalert2";
import { showLoginAlert } from "./AlertMessage";
import axios from "axios";
import toast from "react-hot-toast";
import useAxiosSecure from "../../Hook/useAxiosSecure";
import useCart from "../../Hook/useCart";

export default function FoodCard({ item }) {

  const { name, image, recipe, price, _id } = item;
  const { user, navigate } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure()

  const [cart, refetch] = useCart()

  const handlerAddToCard = (item) => {
    if (user && user?.email) {
      const cartItem = {
        menuId: item._id,
        email: user.email, // Corrected: should use `user.email` instead of `item.user?.email`
        name: item.name,
        image: item.image,
        price: item.price,
      };

      

      // Send to server
      axiosSecure.post("/carts", cartItem).then((res) => {
        if (res.data.insertedId) {
          toast.success(`Added to cart: ${item.name}`);
          refetch()
        }
        console.log("response server ----> ", res.data);
      });
    } else {
      showLoginAlert().then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        }
      });
    }
  };




  return (
    <div className="card bg-base-100 shadow-md">
      
      <div className="p-5">
        <img src={image} alt={name} className="rounded-xl h-48 object-cover w-full" />
      </div>

      <div className="card-body text-start">
        <h2 className="card-title font-bold">{name}</h2>

        <p>{recipe}</p>

        {price && <p className="font-semibold">Price: ${price}</p>}

        <div className="card-actions py-2 justify-start">
          <button
            onClick={() => handlerAddToCard(item)}
            className="btn bg-teal-600 text-white"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}
