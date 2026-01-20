import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const api = axios.create({
    baseURL: 'http://localhost:3000/api', // Should utilize env var in real app
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = useAuthStore.getState().token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle 401/403 - Clear auth if token expired/invalid
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            useAuthStore.getState().clearAuth();
            // Optionally redirect to login via window.location or router
        }
        return Promise.reject(error);
    }
);

export default api;
