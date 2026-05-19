import API from "./api";


export const getProperties = async (params = {}) => {
  try {
    const query = new URLSearchParams(params).toString();
    const res = await API.get(`/property?${query}`);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Failed to fetch properties" };
  }
};


export const getPropertyById = async (id) => {
  try {
    const res = await API.get(`/property/${id}`);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Property not found" };
  }
};


export const addProperty = async (data) => {
  try {
    const res = await API.post("/property", data); 
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Failed to add property" };
  }
};


export const updateProperty = async (id, data) => {
  try {
    const res = await API.put(`/property/${id}`, data);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Update failed" };
  }
};


export const deleteProperty = async (id) => {
  try {
    const res = await API.delete(`/property/${id}`);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Delete failed" };
  }
};