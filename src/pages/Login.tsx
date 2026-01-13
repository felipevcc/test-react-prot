import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../services/axios';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post('/auth/login', { email, password });
            const token = res.data.token;
            if (!token) throw new Error('No se recibió token del backend');
            localStorage.setItem('token', token);
            Swal.fire('Éxito', 'Has iniciado sesión correctamente', 'success');
            navigate('/dashboard');
        } catch (err: any) {
            Swal.fire('Error', err.response?.data?.message || 'Error al iniciar sesión', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <h2 className="mb-4">Login</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label>Email</label>
                            <input 
                                type="email" 
                                className="form-control" 
                                value={email} 
                                onChange={e => setEmail(e.target.value)} 
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label>Contraseña</label>
                            <input 
                                type="password" 
                                className="form-control" 
                                value={password} 
                                onChange={e => setPassword(e.target.value)} 
                                required
                            />
                        </div>
                        <button className="btn btn-primary w-100" disabled={loading}>
                            {loading ? 'Cargando...' : 'Iniciar sesión'}
                        </button>
                        <p className="mt-3">¿No tienes cuenta? <Link to="/signup">Regístrate</Link></p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
