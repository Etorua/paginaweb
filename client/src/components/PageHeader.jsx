import React from 'react';
import { Link } from 'react-router-dom';

const PageHeader = ({ title, bgImage, largeText, breadcrumb }) => {
  return (
    <div className="relative w-full">
        {/* Banner Area */}
        <div className="relative h-64 md:h-[340px] overflow-hidden bg-[#004ec3]">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <img 
                    src={bgImage} 
                    alt={title} 
                    className="w-full h-full object-cover opacity-60 mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#003d99]/90 to-[#004ec3]/70"></div>
            </div>

            {/* Content Container */}
            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                <div className="relative w-full">
                    {/* Large Background Text (Efecto marca de agua) */}
                    <span 
                        className="absolute top-1/2 left-0 text-[8rem] md:text-[10rem] font-bold text-white opacity-[0.07] select-none uppercase tracking-widest transform -translate-y-1/2 pointer-events-none w-full truncate"
                        style={{ fontFamily: 'Arial, sans-serif' }}
                    >
                        {largeText || title}
                    </span>
                    
                    {/* Main Title */}
                    <div className="relative z-10 pl-4 border-l-4 border-white/60">
                         <h1 className="text-4xl md:text-5xl font-bold text-white capitalize">
                            {title}
                        </h1>
                    </div>
                </div>
            </div>
        </div>

        {/* Breadcrumb Bar */}
        <div className="bg-white border-b border-gray-100 py-4">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-gray-500 flex items-center">
                 <span className="w-1.5 h-1.5 bg-[#004ec3] rounded-full mr-3"></span>
                 <Link to="/" className="hover:text-[#004ec3] transition-colors">Home</Link>
                 <span className="mx-2 text-gray-300">/</span>
                 <span className="text-gray-800 capitalize font-medium">{breadcrumb || title}</span>
             </div>
        </div>
    </div>
  );
};

export default PageHeader;
