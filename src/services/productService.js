import axios from 'axios';

const BASE_URL="https://localhost:7089/api";

export const getAllProducts=async()=>{
    const response=await axios.get(`${BASE_URL}/Products`);
    return response.data;
};

export const getAllCategories=async()=>{
    const response=await axios.get(`${BASE_URL}/Categories`);
    return response.data;
};

export const createProduct = async (product) => {
  const token = localStorage.getItem("token");

  const response = await axios.post(
    `${BASE_URL}/Products`,
    product,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const updateProduct = async (id, product) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(
    `${BASE_URL}/Products/${id}`,
    product,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const deleteProduct = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.delete(
    `${BASE_URL}/Products/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};
