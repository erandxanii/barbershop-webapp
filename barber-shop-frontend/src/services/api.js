import axios from "axios";

export default axios.create({
  baseURL: "https://localhost:7098/api", 
  headers: {
    "Content-Type": "application/json",
  },
});
