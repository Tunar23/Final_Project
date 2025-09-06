import axios from 'axios';

const BASE_URL = 'http://localhost:2202/api/CarInfo/cars';

export const fetchData = async () => {
  try {
    const response = await axios.get(`${BASE_URL}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching cars:', error);
    return [];
  }
};
