import axios from 'axios';

export const API_URL = 'http://localhost:8080';

const $api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

$api.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Response interceptor to handle errors
$api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Extract error message from backend response
        if (error.response?.data) {
            const backendError = error.response.data;
            // Common backend error formats
            const errorMessage =
                backendError.message ||
                backendError.error ||
                backendError.detail ||
                (typeof backendError === 'string' ? backendError : null);

            if (errorMessage) {
                // Attach the extracted message to the error object
                error.message = errorMessage;
            }
        }
        return Promise.reject(error);
    }
);

export default $api;
