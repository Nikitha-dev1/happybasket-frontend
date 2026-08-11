import axios from "axios";

const API_URL = "https://localhost:7089/api/Orders";

export const createOrder = async (orderData) => {
  const token = localStorage.getItem("token");

  return await axios.post(
    API_URL,
    orderData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const getMyOrders = async () => {
  const token = localStorage.getItem("token");

  return await axios.get(
    `${API_URL}/my-orders`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};