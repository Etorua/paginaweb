import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Search, Globe, ShoppingCart, User, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
      e.preventDefault();
      setIsSearchOpen(false);
      navigate('/products'); // Simular búsqueda yendo a productos
  };

  const menuStructure = [
    {
      title: 'Productos',
      path: '/products',
      submenu: [
        { label: 'Cilindro hidráulico', link: '/products' },
        { label: 'Bomba de aceite hidraulico', link: '/products' },
        { label: 'Válvula hidráulica', link: '/products' },
        { label: 'Fundición de precisión', link: '/products' },
        { label: 'Tecnología neumática', link: '/products' },
      ]
    },
    {
      title: 'Aplicación',
      path: '/about', // Placeholder
      submenu: [
        { label: 'Maquinaria de Ingeniería', link: '#' },
        { label: 'Minería y Extracción', link: '#' },
        { label: 'Túneles', link: '#' },
        { label: 'Marina', link: '#' },
      ]
    },
    {
      title: 'Sobre ET Center',
      path: '/about',
      submenu: [
        { label: 'Perfil de la empresa', link: '/about' },
        { label: 'Cultura corporativa', link: '/about' },
        { label: 'Eventos importantes', link: '/about' },
        { label: 'Reclutamiento', link: '/careers' },
        { label: 'ET Center colorido', link: '/about' }
      ]
    },
    {
      title: 'Noticias',
      path: '/news',
      submenu: [
        { label: 'Noticias Corporativas', link: '/news' },
        { label: 'Exposiciones', link: '/news' },
        { label: 'Nuevos Productos', link: '/news' }
      ]
    },
    {
      title: 'Contáctenos',
      path: '/about',
      submenu: [
        { label: 'Puntos de servicio', link: '#' },
        { label: 'Buzón de sugerencias', link: '#' },
      ]
    }
  ];

  return (
    <div className="sticky top-0 z-50 flex flex-col bg-white shadow-sm font-sans" onMouseLeave={() => setActiveSubmenu(null)}>
      
      {/* Top Bar (Header Principal) */}
      <nav className="border-b border-gray-100 relative z-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
               {/* Logo simulado similar al azul de la imagen */}
               <Link to="/" className="flex items-center">
                 <div className="bg-[#004ec3] text-white px-4 py-1 rounded-full text-2xl font-bold italic tracking-tighter" style={{transform: 'skewX(-10deg)'}}>
                    ET Center
                 </div>
                 <span className="text-[10px] text-[#004ec3] self-end mb-2 ml-1">®</span>
               </Link>
            </div>

            {/* Desktop Menu - Nivel 1 */}
            <div className="hidden md:flex flex-1 justify-center ml-4 space-x-6 items-center h-full">
              {menuStructure.map((item, index) => (
                <div 
                    key={index}
                    className="relative h-full flex items-center"
                    onMouseEnter={() => setActiveSubmenu(index)}
                >
                    <Link 
                        to={item.path} 
                        className={`text-base lg:text-lg font-medium px-1 inline-flex items-center h-full border-b-2 transition-colors duration-200 whitespace-nowrap ${activeSubmenu === index ? 'border-[#004ec3] text-[#004ec3]' : 'border-transparent text-gray-800 hover:text-[#004ec3]'}`}
                    >
                        {item.title}
                    </Link>
                </div>
              ))}
            </div>

            {/* Right Icons */}
            <div className={`hidden md:flex items-center space-x-6 text-sm text-gray-600 ${isSearchOpen ? 'w-full justify-end' : ''}`}>
               
               {isSearchOpen ? (
                   <form onSubmit={handleSearch} className="flex items-center w-64 border-b border-[#004ec3] py-1 transition-all duration-300">
                       <input 
                            type="text" 
                            placeholder="Buscar productos..." 
                            className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
                            autoFocus
                        />
                        <button type="submit">
                            <Search className="w-4 h-4 text-[#004ec3]" />
                        </button>
                        <X className="w-4 h-4 ml-2 cursor-pointer hover:text-red-500" onClick={() => setIsSearchOpen(false)} />
                   </form>
               ) : (
                <>
                    <Link to="/login" className="flex items-center space-x-1 hover:text-[#004ec3] cursor-pointer" title="Login">
                        <User className="w-4 h-4" />
                    </Link>
                    
                    <Link to="/cart" className="flex items-center space-x-1 hover:text-[#004ec3] cursor-pointer">
                        <ShoppingCart className="w-4 h-4" />
                        <span>Carrito</span>
                    </Link>

                    <a href="https://www.henglihydraulics.com" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 hover:text-[#004ec3] cursor-pointer">
                        <Globe className="w-4 h-4" />
                        <span>Sitio global</span>
                    </a>

                    <div className="relative">
                        <div 
                            className="flex items-center space-x-1 hover:text-[#004ec3] cursor-pointer"
                            onClick={() => setIsLangOpen(!isLangOpen)}
                        >
                            <span>Idiomas</span>
                            <ChevronDown className="w-3 h-3" />
                        </div>
                        {isLangOpen && (
                            <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-100 shadow-lg rounded-md py-2 z-50">
                                <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-[#004ec3] font-bold">Español</button>
                                <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">English</button>
                                <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">中文</button>
                                <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Deutsch</button>
                            </div>
                        )}
                    </div>
                    
                    <Search className="w-5 h-5 text-gray-500 cursor-pointer hover:text-[#004ec3]" onClick={() => setIsSearchOpen(true)} />
                    
                    {/* Boton Admin */}
                    <Link to="/admin" className="text-red-500 font-bold border border-red-500 px-3 py-1 rounded hover:bg-red-50 text-xs">
                        Admin
                    </Link>
                </>
               )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsOpen(!isOpen)} className="text-gray-500 hover:text-gray-700 focus:outline-none">
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Submenu Bar (Nivel 2) - Despliegue Horizontal */}
      <div 
        className={`bg-white border-b border-gray-100 overflow-hidden transition-all duration-300 ease-in-out ${activeSubmenu !== null ? 'max-h-16 opacity-100' : 'max-h-0 opacity-0'}`}
      >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex justify-center items-center h-14 space-x-10">
                {activeSubmenu !== null && menuStructure[activeSubmenu].submenu.map((subItem, subIndex) => (
                    <Link 
                        key={subIndex} 
                        to={subItem.link}
                        className="text-gray-600 hover:text-[#004ec3] text-sm font-medium transition-colors"
                    >
                        {subItem.label}
                    </Link>
                ))}
             </div>
          </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
            {menuStructure.map((item, index) => (
                <div key={index}>
                    <Link to={item.path} className="block px-4 py-3 text-base font-bold text-gray-800 border-b border-gray-50">{item.title}</Link>
                    <div className="bg-gray-50 pl-6">
                        {item.submenu.map((sub, subIdx) => (
                            <Link key={subIdx} to={sub.link} className="block px-4 py-2 text-sm text-gray-600">{sub.label}</Link>
                        ))}
                    </div>
                </div>
            ))}
            <Link to="/admin" className="block px-4 py-3 text-red-500 font-bold">Admin Panel</Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;
