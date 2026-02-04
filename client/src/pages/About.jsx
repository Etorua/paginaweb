import React from 'react';
import PageHeader from '../components/PageHeader';

const About = () => {
  return (
    <div>
      <PageHeader 
          title="Sobre ET Center" 
          largeText="ABOUT US" 
          bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
          breadcrumb="Sobre Nosotros"
      />

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Líder Global en Hidráulica</h2>
          <div className="w-24 h-1 bg-[#004ec3] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
            <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070" 
                alt="Fabrica" 
                className="rounded-lg shadow-lg"
            />
            </div>
            <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Nuestra Historia</h2>
            <p className="text-gray-600 mb-4">
                Fundada en 1990, ET Center ha crecido desde una pequeña fábrica de cilindros hasta convertirse en un líder mundial en la industria hidráulica. Nos dedicamos a proporcionar soluciones de transmisión y control hidráulico de alta gama.
            </p>
            <p className="text-gray-600">
                Con centros de I+D en múltiples países y una red global de ventas, estamos comprometidos con la innovación tecnológica y la satisfacción del cliente.
            </p>
            </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-6 text-center">Nuestros Valores</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow">
                    <span className="text-2xl">🎯</span>
                </div>
                <h3 className="font-bold mb-2">Innovación</h3>
                <p className="text-sm text-gray-500">Buscamos constantemente nuevas tecnologías para mejorar la eficiencia.</p>
            </div>
            <div className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow">
                    <span className="text-2xl">🤝</span>
                </div>
                <h3 className="font-bold mb-2">Colaboración</h3>
                <p className="text-sm text-gray-500">Trabajamos estrechamente con nuestros socios y clientes.</p>
            </div>
            <div className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow">
                    <span className="text-2xl">🌍</span>
                </div>
                <h3 className="font-bold mb-2">Globalización</h3>
                <p className="text-sm text-gray-500">Presencia mundial para servir mejor a la industria.</p>
            </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;
