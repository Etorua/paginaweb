import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">ET Center</h3>
          <p className="text-gray-400 text-sm">
            Excelente fabricante de integración de sistemas y control de transmisión hidráulica.
          </p>
        </div>
        <div>
           <h4 className="font-bold mb-4">Productos</h4>
           <ul className="space-y-2 text-sm text-gray-400">
               <li>Cilindros</li>
               <li>Bombas Hidráulicas</li>
               <li>Válvulas</li>
           </ul>
        </div>
        <div>
           <h4 className="font-bold mb-4">Contacto</h4>
           <p className="text-sm text-gray-400">Jiangsu, China</p>
           <p className="text-sm text-gray-400">+86 4001 0188 89</p>
        </div>
         <div>
           <h4 className="font-bold mb-4">Síguenos</h4>
           {/* Iconos sociales ficticios */}
           <div className="flex space-x-4">
             <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
             <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
           </div>
        </div>
      </div>
      <div className="text-center text-gray-500 text-xs mt-10 border-t border-gray-800 pt-4">
        Copyright © 2026 ET Center. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
