import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct } from '../store/productsSlice';
import { logout } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    image: null
  });

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Crear objeto FormData para envío multipart (ficheros)
    const data = new FormData();
    data.append('title', formData.title);
    data.append('category', formData.category);
    data.append('description', formData.description);
    if (formData.image) {
        data.append('image', formData.image);
    }

    // Despachar acción de Redux
    dispatch(addProduct(data));
    alert('Producto subido correctamente (Simulado si no hay backend conectado)');
    
    // Resetear form
    setFormData({ title: '', category: '', description: '', image: null });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Panel de Administración</h1>
        <button 
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
            Cerrar Sesión
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-6 border-b pb-2">Subir Nuevo Producto / Oferta</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Título del Producto</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:ring-hengli-blue focus:border-hengli-blue" 
              placeholder="Ej: Cilindro de Alta Presión Serie H"
              required
            />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
             <select 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-md"
             >
                 <option value="">Seleccionar Categoría</option>
                 <option value="Cilindros">Cilindros Hidráulicos</option>
                 <option value="Bombas">Bombas y Motores</option>
                 <option value="Valvulas">Válvulas</option>
                 <option value="Sistemas">Sistemas Completos</option>
             </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4" 
              className="w-full px-4 py-2 border rounded-md"
              placeholder="Detalles técnicos y características..."
            ></textarea>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Imagen del Producto</label>
             <input 
               type="file" 
               onChange={handleFileChange}
               className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-hengli-blue hover:file:bg-blue-100" 
             />
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              className="w-full bg-hengli-blue text-white py-3 px-4 rounded-md hover:bg-blue-700 transition font-medium"
            >
               Publicar Producto en la Web
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Admin;
