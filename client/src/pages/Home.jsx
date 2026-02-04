import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productsSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { items: products, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* Hero Section */}
      <div className="relative bg-hengli-blue h-[500px] flex items-center justify-center text-white overflow-hidden">
         <div className="absolute inset-0 bg-black opacity-30"></div>
         {/* Placeholder de imagen de fondo */}
         <img 
            src="https://images.unsplash.com/photo-1565043589221-1a6fd49745ea?q=80&w=1974&auto=format&fit=crop" 
            alt="Hero Background" 
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
         />
         <div className="relative z-10 text-center px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Innovación Hidráulica</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
               Soluciones avanzadas para control de transmisión y sistemas hidráulicos globales.
            </p>
            <button className="bg-white text-hengli-blue px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition">
               Explorar Productos
            </button>
         </div>
      </div>

      {/* Introducción */}
      <section className="py-16 max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Líder Mundial en Hidráulica</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Después de más de 30 años de concentración e innovación, ET Center ha evolucionado de un fabricante de cilindros a una empresa integral de sistemas.
          </p>
      </section>

      {/* Sección Dinámica de Productos (Cargada desde DB) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center border-b-2 border-hengli-blue inline-block pb-2">Nuestros Productos</h2>
            
            {status === 'loading' && <p className="text-center">Cargando productos...</p>}
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {products && products.length > 0 ? (
                   products.map((product) => (
                       <div key={product.id} className="bg-white border rounded-lg shadow-sm hover:shadow-md transition overflow-hidden group">
                           <div className="h-48 bg-gray-200 overflow-hidden">
                               {product.image_url ? (
                                   <img src={`http://localhost:5000${product.image_url}`} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                               ) : (
                                   <div className="w-full h-full flex items-center justify-center text-gray-400">Sin Imagen</div>
                               )}
                           </div>
                           <div className="p-6">
                               <span className="text-xs font-semibold text-hengli-blue uppercase tracking-wider">{product.category}</span>
                               <h3 className="text-xl font-bold mt-2 mb-3">{product.title}</h3>
                               <p className="text-gray-600 text-sm line-clamp-3">{product.description}</p>
                           </div>
                       </div>
                   ))
               ) : status === 'succeeded' ? (
                   <div className="col-span-3 text-center py-10 bg-gray-50 rounded">
                       <p className="text-gray-500">No hay productos cargados todavía. Ve al Admin para subir uno.</p>
                   </div>
               ) : null}
            </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-hengli-blue text-white">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                  <div className="text-4xl font-bold mb-2">1990</div>
                  <div className="text-sm opacity-80">Fundación</div>
              </div>
              <div>
                  <div className="text-4xl font-bold mb-2">9000+</div>
                  <div className="text-sm opacity-80">Empleados</div>
              </div>
              <div>
                  <div className="text-4xl font-bold mb-2">20+</div>
                  <div className="text-sm opacity-80">Países</div>
              </div>
              <div>
                  <div className="text-4xl font-bold mb-2">11</div>
                  <div className="text-sm opacity-80">Bases de Fabricación</div>
              </div>
          </div>
      </section>

    </div>
  );
};

export default Home;
