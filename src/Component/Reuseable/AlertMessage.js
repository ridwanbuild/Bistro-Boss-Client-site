
import Swal from "sweetalert2";

export const showLoginAlert = () => {
  return Swal.fire({
    title: "Please login to add items to cart",
    text: "You need to be logged in to perform this action.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Login Now",


    // ✅ Animations
    showClass: {
      popup: 'animate__animated animate__fadeInDown'
    },
    hideClass: {
      popup: 'animate__animated animate__fadeOutUp'
    }

    


  });
};

