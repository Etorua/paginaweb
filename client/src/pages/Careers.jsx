import React from 'react';
import PageHeader from '../components/PageHeader';

const Careers = () => {
    const jobs = [
        { title: 'Ingeniero Hidráulico Señor', location: 'Changzhou, CN', type: 'Tiempo Completo' },
        { title: 'Gerente de Ventas Regional', location: 'Monterrey, MX', type: 'Tiempo Completo' },
        { title: 'Operador CNC', location: 'Berlin, DE', type: 'Turnos' },
        { title: 'Desarrollador Full Stack', location: 'Remoto / Híbrido', type: 'Contrato' },
    ];

  return (
    <div>
        <PageHeader 
            title="Carreras" 
            largeText="CAREERS" 
            bgImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2000"
        />

        <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Únete a nuestro equipo</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Construye el futuro de la industria hidráulica con nosotros. Buscamos talento apasionado por la innovación.
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-12">
                {/* Sidebar de filtros */}
                <div className="md:w-1/4">
                    <div className="bg-gray-50 p-6 rounded-lg sticky top-24">
                        <h3 className="font-bold text-lg mb-4">Filtrar Empleos</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Ubicación</label>
                                <select className="w-full border rounded p-2">
                                    <option>Todas las ubicaciones</option>
                                    <option>China</option>
                                    <option>México</option>
                                    <option>Alemania</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Departamento</label>
                                <select className="w-full border rounded p-2">
                                    <option>Todos</option>
                                    <option>Ingeniería</option>
                                    <option>Ventas</option>
                                    <option>IT</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Lista de empleos */}
                <div className="md:w-3/4 space-y-4">
                    {jobs.map((job, index) => (
                        <div key={index} className="border p-6 rounded-lg hover:border-hengli-blue transition flex justify-between items-center group bg-white">
                            <div>
                                <h3 className="text-xl font-bold text-gray-800 group-hover:text-hengli-blue">{job.title}</h3>
                                <div className="flex space-x-4 mt-2 text-sm text-gray-500">
                                    <span className="flex items-center">📍 {job.location}</span>
                                    <span className="flex items-center">⏰ {job.type}</span>
                                </div>
                            </div>
                            <button className="px-6 py-2 border border-gray-300 rounded-full text-sm font-medium hover:bg-hengli-blue hover:text-white hover:border-transparent transition">
                                Aplicar
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};

export default Careers;
