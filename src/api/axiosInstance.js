import axios from "axios";
import {apiUrl} from "./apiConfig";

const axiosInstance = axios.create({
    baseURL: apiUrl,
    headers: {
        "Content-Type": "application/json"
    }
});
export default axiosInstance;