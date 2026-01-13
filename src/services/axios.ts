// src/api/axios.ts
import axios from 'axios';
import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router-dom';

const api = axios.create({
    baseURL: 'http://localhost:8080/api/v1',
});

api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) config.headers!['Authorization'] = `Bearer ${token}`;
    return config;
});

api.interceptors.response.use(
    res => res,
    err => {
        if (err.response?.status === 401) {
            Swal.fire('No autorizado', 'Debes iniciar sesión', 'warning');
            window.location.href = '/login';
        }
        return Promise.reject(err);
    }
);

export default api;
