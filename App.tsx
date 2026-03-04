
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MentorshipModules from './components/MentorshipModules';
import VideoGallery from './components/VideoGallery';
import Testimonials from './components/Testimonials';
import AboutKim from './components/AboutKim';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#C5A059] selection:text-black">
      <Navbar />
      <main>
        <Hero />
        
        {/* Banner de Autoridade */}
        <div className="bg-[#C5A059] overflow-hidden py-3 whitespace-nowrap">
          <div className="flex animate-[scroll_40s_linear_infinite] space-x-24 items-center">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-black font-light text-xl uppercase tracking-[0.3em] serif italic">
                Aprovação Garantida • Projeto Selva • O Grito de Guerra • Estude com Estratégia •
              </span>
            ))}
          </div>
        </div>

        <MentorshipModules />
        <VideoGallery />
        <AboutKim />
        <Testimonials />

        {/* Final CTA Section */}
        <section className="py-32 bg-[#0a0a0a] text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#C5A059_0%,_transparent_70%)]"></div>
          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="text-5xl md:text-8xl font-light mb-10 leading-tight serif italic">Vai continuar <br /> <span className="text-[#C5A059]">batendo cabeça?</span></h2>
            <p className="text-xl md:text-2xl font-light mb-14 text-white/60 max-w-2xl mx-auto leading-relaxed">
              O tempo está passando e o próximo edital não vai esperar você estar pronto. 
              Entre para o time dos aprovados agora.
            </p>
            <button className="bg-[#C5A059] text-black px-16 py-6 rounded-sm font-medium text-2xl hover:bg-[#D4B475] transition-all gold-glow transform hover:-translate-y-1 uppercase tracking-widest">
              QUERO MINHA APROVAÇÃO AGORA
            </button>
          </div>
        </section>
      </main>
      <Footer />

      {/* Persistent CTA Button (Mobile) */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <button className="w-full bg-[#C5A059] text-black py-4 rounded-sm font-medium text-lg shadow-2xl border border-black/10 active:scale-95 transition-transform uppercase tracking-widest">
          QUERO SER APROVADO
        </button>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default App;
