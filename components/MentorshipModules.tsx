
import React from 'react';
import * as Icons from 'lucide-react';
import { MODULES } from '../constants';

const MentorshipModules: React.FC = () => {
  return (
    <section id="mentoria" className="py-32 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-[#C5A059] font-light uppercase tracking-[0.4em] mb-4 text-xs">O que você vai receber</h2>
          <h3 className="text-4xl md:text-6xl font-light text-white serif italic">Os Pilares da sua <span className="text-[#C5A059]">Aprovação</span></h3>
          <div className="w-16 h-[1px] bg-[#C5A059]/40 mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {MODULES.map((module) => {
            const IconComponent = (Icons as any)[module.icon];
            return (
              <div 
                key={module.id} 
                className="group p-10 bg-white/[0.02] border border-white/[0.05] rounded-sm hover:border-[#C5A059]/30 transition-all duration-500 transform hover:-translate-y-1"
              >
                <div className="w-12 h-12 flex items-center justify-center mb-8 text-[#C5A059] group-hover:scale-110 transition-transform">
                  {IconComponent && <IconComponent size={32} strokeWidth={1} />}
                </div>
                <h4 className="text-xl font-light text-white mb-5 serif italic tracking-wide">{module.title}</h4>
                <p className="text-white/40 leading-relaxed font-light text-sm">
                  {module.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MentorshipModules;
