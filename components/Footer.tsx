
import React from 'react';
import { Instagram, Youtube, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-12 md:mb-0 text-center md:text-left">
             <span className="text-[#C5A059] font-light text-3xl tracking-widest serif italic">PROJETO <span className="text-white not-italic">SELVA</span></span>
             <p className="text-white/30 mt-4 font-light text-xs tracking-wider">© 2024 Kim Nunes • Todos os direitos reservados.</p>
          </div>
          
          <div className="flex space-x-8">
            <a href="#" className="text-white/20 hover:text-[#C5A059] transition-colors"><Instagram size={24} strokeWidth={1} /></a>
            <a href="#" className="text-white/20 hover:text-[#C5A059] transition-colors"><Youtube size={24} strokeWidth={1} /></a>
            <a href="#" className="text-white/20 hover:text-[#C5A059] transition-colors"><Twitter size={24} strokeWidth={1} /></a>
          </div>
        </div>
        
        <div className="mt-20 pt-10 border-t border-white/5 text-center text-white/10 text-[10px] uppercase tracking-[0.4em] serif italic">
          <p>Feito para quem não aceita menos que a vitória. Selva!</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
