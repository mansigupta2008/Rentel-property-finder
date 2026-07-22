import api from "./api";

// ================= USER =================

// Get All Properties
export const getProperties = async () => {
  const res = await api.get("/properties");
  return res.data;
};

// Get Property By ID
export const getPropertyById = async (id) => {
  const res = await api.get(`/properties/${id}`);
  return res.data;
};

// ================= ADMIN =================

// Add Property
export const addProperty = async (propertyData) => {
  const res = await api.post("/properties", propertyData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

// Update Property
export const updateProperty = async (id, propertyData) => {
  const res = await api.put(`/properties/${id}`, propertyData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

// Get All Properties (Admin)
export const getAdminProperties = async () => {
  const res = await api.get("/admin/properties");
  return res.data;
};

// Delete Property (Admin)
export const deleteAdminProperty = async (id) => {
  const res = await api.delete(`/admin/properties/${id}`);
  return res.data;
};