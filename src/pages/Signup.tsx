import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../services/axios';

const Signup: React.FC = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        username: '',
        firstName: '',
        lastName: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
  
    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //     setLoading(true);
    //     try {
    //         const res = await api.post('/auth/signup', form);

    //       // Guardar token directamente
    //         const token = res.data.token;
    //         if (token) {
    //             localStorage.setItem('token', token);
    //             Swal.fire('Éxito', 'Usuario registrado y autenticado', 'success');
    //             navigate('/dashboard');
    //         } else {
    //             Swal.fire('Éxito', 'Usuario registrado correctamente', 'success');
    //             navigate('/login');
    //         }

    //     } catch (err: any) {
    //         Swal.fire('Error', err.response?.data?.message || 'Error al registrarse', 'error');
    //     } finally {
    //         setLoading(false);
    //     }
    // };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/auth/signup', form);
            Swal.fire('Éxito', 'Usuario registrado correctamente', 'success');
            navigate('/login');
        } catch (err: any) {
            Swal.fire('Error', err.response?.data?.message || 'Error al registrarse', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <h2 className="mb-4">Registro</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label>Usuario</label>
                            <input 
                                type="text" 
                                className="form-control" 
                                name="username"
                                value={form.username} 
                                onChange={handleChange} 
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label>Nombre</label>
                            <input 
                                type="text" 
                                className="form-control" 
                                name="firstName"
                                value={form.firstName} 
                                onChange={handleChange} 
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label>Apellido</label>
                            <input 
                                type="text" 
                                className="form-control" 
                                name="lastName"
                                value={form.lastName} 
                                onChange={handleChange} 
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label>Email</label>
                            <input 
                                type="email" 
                                className="form-control" 
                                name="email"
                                value={form.email} 
                                onChange={handleChange} 
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label>Contraseña</label>
                            <input 
                                type="password" 
                                className="form-control" 
                                name="password"
                                value={form.password} 
                                onChange={handleChange} 
                                required
                            />
                        </div>
                        <button className="btn btn-success w-100" disabled={loading}>
                            {loading ? 'Cargando...' : 'Registrarse'}
                        </button>
                        <p className="mt-3">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Signup;
