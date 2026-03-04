
import React from 'react';
import { CheckCircle2, Award, Zap } from 'lucide-react';
import { ACHIEVEMENTS } from '../constants';

const AboutKim: React.FC = () => {
  return (
    <section id="sobre" className="py-32 bg-[#080808] relative overflow-hidden">
      {/* Subtle Texture Background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#C5A059 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -inset-10 bg-[#C5A059]/5 rounded-full blur-[120px]"></div>
            <div className="relative rounded-sm overflow-hidden border border-white/10 shadow-2xl group">
              <img 
                src="/foto_kim_dark.jpeg" 
                alt="Kim Nunes" 
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition duration-1000 aspect-[4/5] scale-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60"></div>
              <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between">
                <div className="flex items-center space-x-4 bg-white/5 backdrop-blur-xl p-6 rounded-sm border border-white/10 shadow-2xl">
                  <Award className="text-[#C5A059]" size={36} strokeWidth={1} />
                  <div>
                    <p className="text-white font-light text-2xl serif italic leading-none">Kim Nunes</p>
                    <p className="text-[#C5A059] font-light text-[10px] uppercase tracking-[0.3em] mt-2">Delta & Mentor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-[#C5A059] font-light uppercase tracking-[0.5em] mb-6 flex items-center text-xs">
              <span className="w-10 h-[1px] bg-[#C5A059] mr-6"></span>
              O Instrutor
            </h2>
            <h3 className="text-5xl md:text-8xl font-light text-white mb-10 serif italic leading-[0.9]">Não é sorte, <br /> <span className="text-[#C5A059]">é doutrina.</span></h3>
            
            <p className="text-white/60 text-xl leading-relaxed mb-8 font-light italic serif">
              "Eu não ensino o que li em livros, eu ensino o que fiz para vencer a concorrência 06 vezes consecutivas."
            </p>
            <p className="text-white/40 text-lg leading-relaxed mb-10 font-light">
              A jornada policial exige mais que estudo; exige mentalidade de combate. No <span className="text-[#C5A059] italic serif">PROJETO SELVA</span>, você recebe o arsenal completo: cronograma blindado, foco jurídico cirúrgico e a disciplina necessária para colocar a farda.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 text-white/70 font-light bg-white/[0.02] p-5 rounded-sm border border-white/[0.05] hover:border-[#C5A059]/20 transition-all duration-500 group">
                  <CheckCircle2 className="text-[#C5A059] shrink-0 opacity-50 group-hover:opacity-100 transition-opacity" size={18} strokeWidth={1} />
                  <span className="uppercase text-[10px] tracking-[0.2em] serif italic">{item.title}</span>
                </div>
              ))}
            </div>

            <button className="w-full sm:w-auto bg-[#C5A059] text-black px-14 py-5 rounded-sm font-medium text-lg hover:bg-[#D4B475] transition-all gold-glow uppercase tracking-widest transform hover:-translate-y-1">
              QUERO SER TREINADO PELO KIM
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutKim;
