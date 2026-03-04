
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/95 backdrop-blur-md border-b border-[#C5A059]/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-[#C5A059] font-light text-2xl tracking-widest serif italic">PROJETO <span className="text-white not-italic">SELVA</span></span>
          </div>
          
          <div className="hidden md:flex space-x-10 items-center">
            <a href="#inicio" className="text-gray-400 hover:text-[#C5A059] transition font-light tracking-widest text-xs uppercase">Início</a>
            <a href="#mentoria" className="text-gray-400 hover:text-[#C5A059] transition font-light tracking-widest text-xs uppercase">Mentoria</a>
            <a href="#degustacao" className="text-gray-400 hover:text-[#C5A059] transition font-light tracking-widest text-xs uppercase">Aulas Grátis</a>
            <a href="#sobre" className="text-gray-400 hover:text-[#C5A059] transition font-light tracking-widest text-xs uppercase">Sobre Kim</a>
            <button className="border border-[#C5A059]/40 text-[#C5A059] px-8 py-2 rounded-sm font-light tracking-widest text-xs hover:bg-[#C5A059] hover:text-black transition-all uppercase">
              COMEÇAR AGORA
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[#C5A059]">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black border-b border-[#C5A059]/20 px-4 py-8 space-y-6">
          <a href="#inicio" onClick={() => setIsMenuOpen(false)} className="block text-xl font-light text-white hover:text-[#C5A059] serif italic">Início</a>
          <a href="#mentoria" onClick={() => setIsMenuOpen(false)} className="block text-xl font-light text-white hover:text-[#C5A059] serif italic">Mentoria</a>
          <a href="#degustacao" onClick={() => setIsMenuOpen(false)} className="block text-xl font-light text-white hover:text-[#C5A059] serif italic">Aulas Grátis</a>
          <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="block text-xl font-light text-white hover:text-[#C5A059] serif italic">Sobre Kim</a>
          <button className="w-full bg-[#C5A059] text-black px-6 py-4 rounded-sm font-medium text-lg uppercase tracking-widest">QUERO SER APROVADO</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
