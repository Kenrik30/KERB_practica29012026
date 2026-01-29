import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'https://697a924c0e6ff62c3c59af57.mockapi.io',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});
export default axiosInstance;