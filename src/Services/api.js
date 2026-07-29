import axios from 'axios'

const API = axios.create({
    baseURL: 'http://localhost:4000/eventplanner',
    withCredentials: true
})

// Request interceptor to add token if needed
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor to handle unauthorized errors
API.interceptors.response.use(
    (response) => response,
    (error) => {
        // If error is 401 (Unauthorized), redirect to login
        if (error.response?.status === 401) {
            localStorage.clear();
            sessionStorage.clear();
            window.location.href = "/";
        }
        return Promise.reject(error);
    }
);

export default API