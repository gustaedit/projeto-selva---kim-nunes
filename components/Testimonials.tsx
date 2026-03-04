
import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 blur-[120px] rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-[#C5A059] font-light uppercase tracking-[0.4em] mb-4 text-xs">Prova Social</h2>
          <h3 className="text-4xl md:text-6xl font-light text-white serif italic">Alunos que já conquistaram a <span className="text-[#C5A059]">Farda</span></h3>
          <div className="w-16 h-[1px] bg-[#C5A059]/40 mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white/[0.02] p-10 rounded-sm border border-white/[0.05] hover:border-[#C5A059]/20 transition-all duration-500">
              <div className="flex text-[#C5A059] mb-8 opacity-50">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-white/60 italic mb-10 relative serif font-light leading-relaxed">
                <Quote className="absolute -top-6 -left-6 text-white/5" size={48} strokeWidth={1} />
                "{t.quote}"
              </p>
              <div className="flex items-center pt-6 border-t border-white/5">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full mr-4 border border-[#C5A059]/30 grayscale" />
                <div>
                  <h4 className="text-white font-light serif italic tracking-wide">{t.name}</h4>
                  <p className="text-[#C5A059] text-[10px] uppercase tracking-[0.2em] mt-1">{t.achievement}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
