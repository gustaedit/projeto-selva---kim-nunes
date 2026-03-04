
import React from 'react';
import { Play, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black z-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_90%)] z-10 opacity-60"></div>
        <img 
          src="/foto_de_fundo.webp" 
          alt="Kim Nunes" 
          className="w-full h-full object-cover object-center scale-105"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center bg-[#C5A059]/10 border border-[#C5A059]/30 backdrop-blur-md px-6 py-2 rounded-full text-[#C5A059] font-medium mb-8 tracking-[0.2em] uppercase text-xs md:text-sm">
          <ShieldCheck className="mr-2" size={18} />
          <span>VAGAS LIMITADAS PARA A TURMA ELITE 2024</span>
        </div>
        
        <h1 className="text-6xl md:text-9xl font-light text-white mb-6 tracking-tight leading-none italic drop-shadow-2xl">
          O <span className="text-[#C5A059]">Grito</span> de <br /> <span className="text-[#C5A059]">Guerra</span>.
        </h1>
        
        <p className="text-xl md:text-3xl text-white/80 mb-10 max-w-3xl mx-auto font-light italic serif">
          A estratégia militar aplicada à sua aprovação. <br />
          <span className="text-[#C5A059] border-b border-[#C5A059]/30 pb-1">PROJETO SELVA</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="w-full sm:w-auto bg-[#C5A059] text-black px-12 py-5 rounded-sm font-medium text-xl hover:bg-[#D4B475] transition-all gold-glow transform hover:-translate-y-1 uppercase tracking-widest">
            QUERO SER APROVADO
          </button>
          <a href="#degustacao" className="w-full sm:w-auto bg-white/5 backdrop-blur-md border border-white/10 text-white px-10 py-5 rounded-sm font-medium text-lg hover:bg-white/10 transition-all flex items-center justify-center uppercase tracking-widest">
            <Play className="mr-2 fill-white" size={18} />
            ASSISTIR AULA
          </a>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 max-w-4xl mx-auto">
          {[
            { val: "06", label: "Aprovações" },
            { val: "2k+", label: "Alunos" },
            { val: "100%", label: "Foco Tático" },
            { val: "SELVA", label: "Missão" }
          ].map((item, idx) => (
            <div key={idx} className="text-center group">
              <p className="text-[#C5A059] text-4xl md:text-5xl font-light mb-2 serif italic">{item.val}</p>
              <div className="h-[1px] w-8 bg-[#C5A059]/30 mx-auto mb-3"></div>
              <p className="text-white/40 text-[10px] font-medium uppercase tracking-[0.3em]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
