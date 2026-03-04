
import React from 'react';
import { Play, ExternalLink } from 'lucide-react';
import { VIDEOS } from '../constants';

const VideoGallery: React.FC = () => {
  return (
    <section id="degustacao" className="py-32 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20">
          <div className="mb-8 md:mb-0">
            <h2 className="text-[#C5A059] font-light uppercase tracking-[0.4em] mb-4 flex items-center text-xs">
              <span className="w-10 h-[1px] bg-[#C5A059] mr-4"></span>
              Conteúdo de Elite
            </h2>
            <h3 className="text-4xl md:text-6xl font-light text-white serif italic">Aulas e Estratégias <span className="text-[#C5A059]">Gratuitas</span></h3>
          </div>
          <a 
            href="https://www.youtube.com/@KimNunes" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center text-[#C5A059] font-light text-sm tracking-[0.2em] border-b border-[#C5A059]/30 pb-2 hover:text-[#D4B475] hover:border-[#D4B475] transition uppercase serif italic"
          >
            CANAL NO YOUTUBE <ExternalLink size={16} className="ml-3" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {VIDEOS.map((video) => (
            <a 
              key={video.id} 
              href={`https://www.youtube.com/watch?v=${video.id}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group cursor-pointer block"
            >
              <div className="relative aspect-video rounded-sm overflow-hidden mb-8 border border-white/10 group-hover:border-[#C5A059]/40 transition-all duration-500 shadow-2xl">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105 brightness-75 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-[#C5A059] text-black p-5 rounded-full shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-500">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>
              </div>
              <h4 className="text-xl font-light text-white group-hover:text-[#C5A059] transition serif italic tracking-wide leading-tight">
                {video.title}
              </h4>
              <p className="text-white/30 mt-3 font-light text-[10px] uppercase tracking-[0.3em] flex items-center">
                Assistir no YouTube <ExternalLink size={10} className="ml-2" />
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
