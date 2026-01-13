import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import api from '../services/axios';
import type { TicketPriorityResponse } from '../types/TicketPriorityResponse';

const Dashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'tickets' | 'create'>('tickets');
    const [tickets, setTickets] = useState<TicketPriorityResponse[]>([]);
    const [page, setPage] = useState(0);
    const [pageSize] = useState(5);
    const [totalPages, setTotalPages] = useState(0);

    const [form, setForm] = useState({
        type: 'INCIDENTE',
        manualPriority: 1,
    });

    const fetchTickets = async () => {
        try {
            const res = await api.get(`/tickets/prioritized?page=${page}&pageSize=${pageSize}`);
            setTickets(res.data.items);
            setTotalPages(res.data.totalPages);
        } catch (err: any) {
            Swal.fire('Error', err.response?.data?.message || 'Error cargando tickets', 'error');
        }
    };

    useEffect(() => {
        if (activeTab === 'tickets') fetchTickets();
    }, [activeTab, page]);

    const handlePrev = () => setPage(prev => Math.max(prev - 1, 0));
    const handleNext = () => setPage(prev => Math.min(prev + 1, totalPages - 1));

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/tickets/create', form);
            Swal.fire('Éxito', 'Ticket creado correctamente', 'success');
            setForm({ type: 'INCIDENTE', manualPriority: 1 });
            setActiveTab('tickets');
            setPage(0);
        } catch (err: any) {
            Swal.fire('Error', err.response?.data?.message || 'Error creando ticket', 'error');
        }
    };

    return (
        <div className="container-fluid">
            <div className="row vh-100">
                {/* Sidebar */}
                <div className="col-md-2 bg-light border-end p-3">
                    <h4>Dashboard</h4>
                    <ul className="nav flex-column">
                        <li className="nav-item">
                            <button 
                                className={`btn w-100 mb-2 ${activeTab === 'tickets' ? 'btn-primary' : 'btn-outline-primary'}`}
                                onClick={() => setActiveTab('tickets')}
                            >
                                Tickets Priorizados
                            </button>
                        </li>
                        <li className="nav-item">
                            <button 
                                className={`btn w-100 ${activeTab === 'create' ? 'btn-success' : 'btn-outline-success'}`}
                                onClick={() => setActiveTab('create')}
                            >
                                Radicar Solicitud
                            </button>
                        </li>
                    </ul>
                </div>

                {/* Main content */}
                <div className="col-md-10 p-4">
                    {activeTab === 'tickets' && (
                        <>
                            <h3>Tickets Priorizados</h3>
                            <table className="table table-striped">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Tipo</th>
                                        <th>Prioridad Manual</th>
                                        <th>Prioridad Calculada</th>
                                        <th>Fecha</th>
                                        <th>Usuario</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tickets && tickets.map(t => (
                                        <tr key={t.id}>
                                            <td>{t.id}</td>
                                            <td>{t.type}</td>
                                            <td>{t.manualPriority}</td>
                                            <td>{t.calculatedPriority}</td>
                                            <td>{new Date(t.createdAt).toLocaleString()}</td>
                                            <td>{t.username}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div className="d-flex justify-content-between">
                                <button className="btn btn-secondary" onClick={handlePrev} disabled={page === 0}>
                                    Anterior
                                </button>
                                <span>Página {page + 1} de {totalPages}</span>
                                <button className="btn btn-secondary" onClick={handleNext} disabled={page + 1 >= totalPages}>
                                    Siguiente
                                </button>
                            </div>
                        </>
                    )}

                    {activeTab === 'create' && (
                        <>
                            <h3>Radicar Solicitud</h3>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label>Tipo</label>
                                    <select name="type" className="form-select" value={form.type} onChange={handleChange}>
                                        <option value="INCIDENTE">Incidente</option>
                                        <option value="REQUERIMIENTO">Requerimiento</option>
                                        <option value="CONSULTA">Consulta</option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label>Prioridad Manual (1-5)</label>
                                    <input
                                        type="number"
                                        name="manualPriority"
                                        className="form-control"
                                        min={1}
                                        max={5}
                                        value={form.manualPriority}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <button className="btn btn-success">Radicar</button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
