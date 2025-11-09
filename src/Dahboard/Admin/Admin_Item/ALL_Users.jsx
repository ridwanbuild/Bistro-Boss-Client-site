import React from "react";
import SectionTitle from "../../../Component/Reuseable/SectionTitle";
import useAxiosSecure from "../../../Hook/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import useAllUser from "../../../Hook/useAllUser";

export default function ALL_Users() {
  const axiosSecure = useAxiosSecure();
  
  const [refetch, users] = useAllUser()



  // delete user here
  const handleDelete = (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this item?"
    );
    if (!confirm) {
      toast("Deletion cancelled");
      return;
    }

    axiosSecure
      .delete(`/users/${id}`)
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

  // make admin or update here
  const handlerMakeAdmin = (id) => {
    axiosSecure.patch(`/users/admin/${id}`).then((res) => {
      console.log(res.data);
      if (res.data.modifiedCount > 0) {
        refetch();
        toast.success("successfully admin crate");
      }
    });
  };

  

  return (
    <div>
      <div>
        <SectionTitle
          subHeading={"---How many??---"}
          heading={"MANAGE ALL USERS"}
        ></SectionTitle>
      </div>

      <div className="p-5 bg-white">
        <h1 className="font-bold text-xl">Total User: {users.length} </h1>

        <div className="py-2">
          <div className="overflow-x-auto">
            <table className="table">
              {/* head */}
              <thead className="bg-color">
                <tr>
                  <th></th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {/* row 1 */}

                {users?.map((item, index) => (
                  <>
                    <tr key={item._id}>
                      <th>{index + 1}</th>
                      <td>{item.name}</td>
                      <td>{item.email}</td>

                     <td className="cursor-pointer border">
                     
                       {item.role === "admin" ? (
                        "Admin"
                      ) : (

                        <>
                          <p
                            onClick={() => handlerMakeAdmin(item._id)}
                          >
                            {users.role || "Make Admin"}

                          </p>
                        </>

                      )}
                     </td>

                      <td
                        className="text-red-500 cursor-pointer"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </td>
                    </tr>
                  </>
                ))}

                <tr></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
