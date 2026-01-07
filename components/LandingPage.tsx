import React from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface LandingPageProps {
  lang: Language;
  onLogin: () => void;
  onSignup: () => void;
  setLang: (lang: Language) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ lang, onLogin, onSignup, setLang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-hq-950 text-slate-200 font-sans flex flex-col relative overflow-hidden selection:bg-hq-accent selection:text-hq-950">
       
       {/* Ambient Backgrounds */}
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[20%] w-[800px] h-[800px] bg-hq-accent/10 rounded-full blur-[150px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"></div>
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(2, 6, 23, 0.9), rgba(2, 6, 23, 0.95))' }}></div>
       </div>

       {/* Simple Header for Language */}
       <header className="p-6 flex justify-end relative z-20">
          <div className="flex items-center space-x-1 bg-hq-900/80 backdrop-blur rounded-full p-1 border border-hq-700 shadow-lg">
              {(['en', 'zh', 'jp', 'kr'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 text-xs font-bold rounded-full transition-all duration-300 ${lang === l ? 'bg-hq-accent text-hq-950 shadow-[0_0_10px_rgba(0,243,255,0.6)]' : 'text-slate-400 hover:text-white'}`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
       </header>

       <main className="flex-1 flex flex-col items-center justify-center text-center px-4 relative z-10">
          
          <div className="max-w-5xl mx-auto space-y-10">
             
             {/* Tag */}
             <div className="inline-flex items-center space-x-2 bg-hq-800/50 border border-hq-700 rounded-full px-4 py-1.5 backdrop-blur-md shadow-[0_0_15px_rgba(0,243,255,0.1)]">
                <span className="w-2 h-2 rounded-full bg-hq-accent animate-[pulse_2s_infinite]"></span>
                <span className="text-xs font-mono uppercase tracking-widest text-hq-accent-light">Accepting New Executives for Q4</span>
             </div>

             {/* Hero Title */}
             <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 drop-shadow-sm">
               {t.landingHeroTitle}
             </h1>
             
             <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
               {t.landingHeroSubtitle}
             </p>

             {/* CTA Buttons */}
             <div className="pt-8 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <button 
                  onClick={onSignup}
                  className="group relative px-10 py-5 bg-hq-accent text-hq-950 font-bold text-lg tracking-wider rounded-sm overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(0,243,255,0.6)] w-full sm:w-auto"
                >
                   <span className="relative z-10">{t.enterPortal}</span>
                   {/* Shine effect */}
                   <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent z-0"></div>
                </button>

                <button 
                  onClick={onLogin}
                  className="px-10 py-5 bg-transparent border border-hq-600 text-white font-medium text-lg tracking-wider rounded-sm transition-all hover:border-hq-accent hover:text-hq-accent w-full sm:w-auto"
                >
                   {t.login}
                </button>
             </div>
          </div>

          {/* Features Grid */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto w-full px-4">
              {[
                { title: t.feature1Title, desc: t.feature1Desc, iconPath: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
                { title: t.feature2Title, desc: t.feature2Desc, iconPath: "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" },
                { title: t.feature3Title, desc: t.feature3Desc, iconPath: "M13 10V3L4 14h7v7l9-11h-7z" }
              ].map((feature, idx) => (
                <div key={idx} className="group p-8 border border-hq-800 bg-hq-900/40 rounded-xl hover:bg-hq-800/60 hover:border-hq-accent/50 transition-all duration-300 backdrop-blur-sm relative overflow-hidden">
                    {/* Hover Glow */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-hq-accent to-blue-600 rounded-xl opacity-0 group-hover:opacity-20 blur-lg transition duration-500"></div>
                    
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-hq-800 rounded-lg flex items-center justify-center mb-6 text-hq-accent border border-hq-700 group-hover:scale-110 transition-transform shadow-neon-sm">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.iconPath}></path></svg>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-hq-accent transition-colors">{feature.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
                    </div>
                </div>
              ))}
          </div>
       </main>

       <footer className="py-8 text-center text-xs text-slate-600 relative z-10 border-t border-hq-800/50 bg-hq-950">
         <div className="flex justify-center items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <p>Operational Status: Online • Latency: 12ms</p>
         </div>
         <p className="mt-2">© 2024 ExecFluent. Serving Beijing, Tokyo, Seoul.</p>
       </footer>
    </div>
  );
};

export default LandingPage;