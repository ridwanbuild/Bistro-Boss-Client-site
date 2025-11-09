import React from "react";
import useCart from "../../../Hook/useCart";
import useAxiosSecure from "../../../Hook/useAxiosSecure";
import toast from "react-hot-toast";

export default function My_Cart() {
  const [cart, refetch] = useCart();
  const axiosSecure = useAxiosSecure();

  // Total price calculation
 const totalPrice = cart.reduce((total, item) => total + Number(item.price || 0), 0);


  
  const handleDelete = (id) => {
    const confirm = window.confirm("Are you sure you want to delete this item?");
    if (!confirm) {
      toast("Deletion cancelled");
      return;
    }


    axiosSecure.delete(`/carts/${id}`)
      .then((res) => {
        if (res.data.deletedCount > 0) {
          toast.success("Item deleted successfully");
          refetch();
        } else {
          toast.error("Failed to delete item");
        }
      })
      .catch(() => {
        toast.error("An error occurred while deleting");
      });
  };


  return (
    <div className="p-4">

      {/* Top summary */}
      <div className="flex items-center justify-between px-3 mb-4">
        <h1 className="font-semibold text-lg">Total Orders: {cart.length}</h1>
        <h1 className="font-semibold text-lg">Total Price: ${totalPrice.toFixed(2)}</h1>
        <button className="btn border-0 btn-neutral shadow-none h-7 min-w-9">
          Pay
        </button>
      </div>


      {/* Cart Table or Empty Message */}
      {cart.length === 0 ? (
        <div className="text-center py-10 text-gray-500 font-medium">
          No items in the cart yet. Add something delicious!
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table border border-gray-300">
            <thead>
              <tr className="bg-[#e9b465] text-white border-b border-gray-300">
                <th className="border-r border-gray-300">Serial</th>
                <th className="border-r border-gray-300">Item Image</th>
                <th className="border-r border-gray-300">Item Name</th>
                <th className="border-r border-gray-300">Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, index) => (
                <tr key={item._id || index} className="border-b border-gray-200">
                  <td className="border-r border-gray-200">{index + 1}</td>
                  <td className="border-r border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img src={item.image} alt={item.name} />
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="border-r border-gray-200">{item.name}</td>
                  <td className="border-r border-gray-200">${item.price}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="btn btn-sm btn-error text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
