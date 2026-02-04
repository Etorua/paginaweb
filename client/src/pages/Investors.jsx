import React from 'react';
import PageHeader from '../components/PageHeader';

const Investors = () => {
  return (
    <div>
        <PageHeader 
            title="Inversores" 
            largeText="INVESTOR RELATIONS" 
            bgImage="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2000"
        />

        <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-2xl p-12 text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Relaciones con Inversores</h2>
                <p className="text-xl text-gray-300">Transparencia, Crecimiento y Valor Sostenible</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="border p-6 rounded-lg text-center hover:shadow-md transition">
                    <div className="text-[#004ec3] text-4xl mb-4">📈</div>
                    <h3 className="text-xl font-bold mb-2">Informes Financieros</h3>
                    <p className="text-sm text-gray-500 mb-4">Acceda a nuestros reportes anuales y trimestrales.</p>
                    <button className="text-[#004ec3] font-medium">Descargar PDF</button>
                </div>
                <div className="border p-6 rounded-lg text-center hover:shadow-md transition">
                    <div className="text-[#004ec3] text-4xl mb-4">📢</div>
                    <h3 className="text-xl font-bold mb-2">Anuncios</h3>
                    <p className="text-sm text-gray-500 mb-4">Comunicados oficiales a la bolsa de valores.</p>
                    <button className="text-[#004ec3] font-medium">Ver Lista</button>
                </div>
                <div className="border p-6 rounded-lg text-center hover:shadow-md transition">
                    <div className="text-[#004ec3] text-4xl mb-4">🏛️</div>
                    <h3 className="text-xl font-bold mb-2">Gobierno Corporativo</h3>
                    <p className="text-sm text-gray-500 mb-4">Estructura de la junta directiva y estatutos.</p>
                    <button className="text-[#004ec3] font-medium">Leer Más</button>
                </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="font-bold text-lg mb-4">Datos Bursátiles (Simulado)</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                        <span className="block text-sm text-gray-500">Precio Actual</span>
                        <span className="text-2xl font-bold text-green-600">64.52 CNY</span>
                    </div>
                    <div>
                        <span className="block text-sm text-gray-500">Cambio</span>
                        <span className="text-2xl font-bold text-green-600">+1.2%</span>
                    </div>
                    <div>
                        <span className="block text-sm text-gray-500">Código</span>
                        <span className="text-xl font-bold">601100</span>
                    </div>
                    <div>
                        <span className="block text-sm text-gray-500">Mercado</span>
                        <span className="text-xl font-bold">SHA</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Investors;
