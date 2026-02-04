import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productsSlice';
import PageHeader from '../components/PageHeader';

const Products = () => {
    const dispatch = useDispatch();
    const { items: products, status } = useSelector((state) => state.products);
  
    useEffect(() => {
      // Recargar productos si no están cargados
      if (status === 'idle') {
        dispatch(fetchProducts());
      }
    }, [status, dispatch]);

  return (
    <div>
        <PageHeader 
            title="producto" 
            largeText="PRODUCTS" 
            bgImage="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000"
        />

        <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="flex justify-between items-end mb-10">
                <div>
                    <p className="text-gray-500 mt-2">Explora nuestra gama completa de componentes hidráulicos de alta precisión.</p>
                </div>
                <div className="hidden md:block">
                    <span className="text-gray-400 text-sm">Mostrando todos los productos disponibles</span>
                </div>
            </div>

            {/* Filtros simples (Visuales) */}
            <div className="flex space-x-4 mb-8 overflow-x-auto pb-2">
                <button className="px-4 py-2 bg-[#004ec3] text-white rounded-full text-sm">Todos</button>
                <button className="px-4 py-2 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-full text-sm">Cilindros</button>
                <button className="px-4 py-2 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-full text-sm">Bombas</button>
                <button className="px-4 py-2 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-full text-sm">Válvulas</button>
            </div>

            {/* Grid de Productos reusando la lógica de Home pero layout diferente */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products && products.map((product) => (
                        <div key={product.id} className="relative group bg-white border border-gray-100 hover:shadow-xl transition duration-300 flex flex-col h-full rounded-sm">
                            {/* Imagen con padding generoso para simular el estilo blanco limpio */}
                            <div className="h-48 p-6 flex items-center justify-center bg-white overflow-hidden">
                                {product.image_url ? (
                                    // Manejo de URLs relativas (uploads locales) vs absolutas (seed externo)
                                    <img 
                                        src={product.image_url.startsWith('http') ? product.image_url : `http://localhost:5000${product.image_url}`} 
                                        alt={product.title} 
                                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition duration-500" 
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">Sin Imagen</div>
                                )}
                            </div>
                            
                            {/* Contenido Texto */}
                            <div className="p-4 text-center border-t border-gray-50 flex-grow flex flex-col justify-center">
                                <h3 className="text-lg font-normal text-gray-800 group-hover:text-hengli-blue">{product.title}</h3>
                            </div>

                            {/* Decoración esquina azul (Triangulo pequeño en esquina inferior derecha) */}
                            <div className="absolute bottom-0 right-0 opacity-0 group-hover:opacity-100 transition duration-300">
                                <div className="w-0 h-0 
                                    border-b-[10px] border-b-hengli-blue 
                                    border-l-[10px] border-l-transparent">
                                </div>
                            </div>
                            {/* Borde inferior azul al hover */}
                            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-hengli-blue scale-x-0 group-hover:scale-x-100 transition duration-300 origin-left"></div>
                        </div>
                    ))}
                    {products.length === 0 && Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="animate-pulse border rounded-lg p-4 bg-white">
                            <div className="h-48 bg-gray-200 rounded mb-4"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 mx-auto"></div>
                        </div>
                    ))}
            </div>
        </div>
    </div>
  );
};

export default Products;
