import React from 'react';
import PageHeader from '../components/PageHeader';

const News = () => {
  const newsItems = [
    {
      id: 1,
      date: '18 Oct 2024',
      title: 'ET Center lanza el cilindro de pilotaje más grande del mundo',
      summary: 'Un hito en la ingeniería moderna, este nuevo cilindro permitirá operaciones de mayor escala en la industria marítima.',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=2070'
    },
    {
      id: 2,
      date: '11 Sep 2024',
      title: 'Ceremonia de firma entre ET Center y Siemens Energy',
      summary: 'Una alianza estratégica para desarrollar nuevas tecnologías de rociado y eficiencia energética.',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=2032'
    },
    {
      id: 3,
      date: '05 Ago 2024',
      title: 'Expansión de la planta en México',
      summary: 'Para servir mejor al mercado americano, ET Center inaugura una nueva línea de producción en Nuevo León.',
      image: 'https://images.unsplash.com/photo-1565514020176-db79237b67e7?auto=format&fit=crop&q=80&w=2070'
    }
  ];

  return (
    <div>
        <PageHeader 
            title="Noticias" 
            largeText="NEWS CENTER" 
            bgImage="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=2000"
        />
        
        <div className="max-w-7xl mx-auto px-4 py-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 border-l-4 border-[#004ec3] pl-4">Últimas Actualizaciones</h2>
            
            <div className="space-y-8">
                {newsItems.map((item) => (
                <div key={item.id} className="flex flex-col md:flex-row bg-white border rounded-lg overflow-hidden hover:shadow-lg transition">
                    <div className="md:w-1/3 h-48 md:h-auto">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 md:w-2/3 flex flex-col justify-center">
                    <span className="text-sm text-[#004ec3] font-semibold mb-2">{item.date}</span>
                    <h2 className="text-xl font-bold text-gray-800 mb-3 hover:text-[#004ec3] cursor-pointer">{item.title}</h2>
                    <p className="text-gray-600 mb-4">{item.summary}</p>
                    <button className="text-[#004ec3] font-medium hover:underline self-start">Leer más →</button>
                    </div>
                </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default News;
