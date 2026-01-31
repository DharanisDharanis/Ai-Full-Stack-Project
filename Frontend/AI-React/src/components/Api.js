import axios from "axios";

// Base URL points to your Spring Boot controller
const API = axios.create({
  baseURL: "http://localhost:8080/api/sample",
});

export const registerUser = (data) => API.post("/save", data); // matches backend POST
export const getAllUsers = () => API.get("/all"); // matches backend GET
