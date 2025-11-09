import axios from "axios";

const axiosPublic = axios.create({
  baseURL: "https://bistro-boss-two-user.vercel.app",
});

export default function useAxiosPublic() {
  return axiosPublic;
}
