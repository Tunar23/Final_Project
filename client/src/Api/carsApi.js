import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

export const fetchData = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/cars`);
    return response.data;
  } catch (error) {
    console.error('Error fetching cars:', error);
    return [];
  }
};
