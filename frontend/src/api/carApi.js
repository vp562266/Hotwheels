import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust if needed

// Named exports version
export const getCars = () => axios.get(`${API_BASE_URL}/cars`);
export const getFeaturedCars = () => axios.get(`${API_BASE_URL}/cars?featured=true`);
export const getCarById = (id) => axios.get(`${API_BASE_URL}/cars/${id}`);
export const addCar = (carData) => axios.post(`${API_BASE_URL}/cars`, carData,{
  headers: {
    'Content-Type': 'multipart/form-data' // Explicitly set content type
  }
});
export const updateCar = (id, carData, email) => {
  // Get the user token from localStorage if available
  const userToken = localStorage.getItem('token');

  // Add email and userToken to the car data
  const updatedData = {
    ...carData,
    email,
    userToken
  };

  return axios.put(`${API_BASE_URL}/cars/${id}`, updatedData);
};
export const deleteCar = (id, email) => {
  // Get the user token from localStorage if available
  const userToken = localStorage.getItem('token');

  return axios.delete(`${API_BASE_URL}/cars/${id}`, {
    data: {
      email,
      userToken // Include the user token for authentication
    }
  });
};

// Default export version (alternative)
export default {
  getCars,
  getFeaturedCars,
  getCarById,
  addCar,
  updateCar,
  deleteCar
};