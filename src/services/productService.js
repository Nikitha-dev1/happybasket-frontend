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
