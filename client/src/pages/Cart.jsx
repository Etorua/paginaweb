import React from 'react';
import PageHeader from '../components/PageHeader';
import { ShoppingCart } from 'lucide-react';

const Cart = () => {
  return (
    <div>
        <PageHeader 
            title="Carrito de Compras" 
            largeText="SHOPPING CART" 
            bgImage="https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=2000"
        />

        <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[400px]">
            <div className="bg-gray-100 p-8 rounded-full mb-6">
                <ShoppingCart className="w-16 h-16 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Su carrito está vacío</h2>
            <p className="text-gray-500 mb-8">Parece que aún no has añadido ningún producto de ET Center.</p>
            <a href="/products" className="px-8 py-3 bg-[#004ec3] text-white rounded-full font-bold hover:bg-blue-700 transition">
                Ir a Productos
            </a>
        </div>
    </div>
  );
};

export default Cart;
