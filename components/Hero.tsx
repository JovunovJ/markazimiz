
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="inline-block mb-4 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
          <span className="text-sm font-semibold text-indigo-400 tracking-wide uppercase">AI Ta'limida Inqilob</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Kelajakni <span className="gradient-text">AI Academy</span> <br /> Bilan Yarating
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          O'zbekistondagi ilk professional Sun'iy Intellekt akademiyasi. Zamonaviy bilimlar va yuqori daromadli kasb sari ilk qadamingiz.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#courses" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg shadow-indigo-600/30">
            Kurslarni ko'rish
          </a>
          <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white border border-white/10 rounded-xl font-bold transition-all">
            Bepul konsultatsiya
          </a>
        </div>
        
        <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 opacity-60">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-white">500+</span>
            <span className="text-sm text-left">Bitiruvchilar</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-white">12+</span>
            <span className="text-sm text-left">Kurslar</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-white">95%</span>
            <span className="text-sm text-left">Ish bilan ta'minlangan</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
