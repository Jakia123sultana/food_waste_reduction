import axios from "axios";


const axiosInstance = axios.create({
  baseURL: `https://food-wast-reduction-server.vercel.app`,
});

const useAxios = () => {
  return axiosInstance;
};

export default useAxios;
