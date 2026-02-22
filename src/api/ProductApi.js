import axios from "axios";

export const getProducts = () => axios.get('https://json-api.uz/api/project/products-e/products')