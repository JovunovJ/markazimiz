
import React, { useState } from 'react';

interface NavbarProps {
  setView: (view: 'home' | 'admin') => void;
}

const Navbar: React.FC<NavbarProps> = ({ setView }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/10 glass-morphism">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
              <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center">
                <i className="fas fa-microchip text-xl text-white"></i>
              </div>
              <span className="text-2xl font-bold font-heading gradient-text">AI Academy</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-baseline space-x-8 mr-4">
              <a href="#courses" className="text-gray-300 hover:text-white px-3 py-2 transition-colors text-sm font-medium">Kurslar</a>
              <a href="#instructors" className="text-gray-300 hover:text-white px-3 py-2 transition-colors text-sm font-medium">O'qituvchilar</a>
              <a href="#features" className="text-gray-300 hover:text-white px-3 py-2 transition-colors text-sm font-medium">Imkoniyatlar</a>
            </div>
            <a href="#contact" className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition-all font-bold text-sm">Bog'lanish</a>
            
            {/* Admin entry point for easy access during development */}
            <button 
              onClick={() => setView('admin')}
              className="p-2 text-slate-600 hover:text-indigo-400 transition-colors"
              title="Admin Panel"
            >
              <i className="fas fa-cog"></i>
            </button>
          </div>
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setView('admin')}
              className="p-2 text-slate-600"
            >
              <i className="fas fa-cog"></i>
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white focus:outline-none"
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
            <a href="#courses" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-4">Kurslar</a>
            <a href="#instructors" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-4">O'qituvchilar</a>
            <a href="#features" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-4">Imkoniyatlar</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="text-indigo-400 font-bold block px-3 py-4">A'zo bo'lish</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
