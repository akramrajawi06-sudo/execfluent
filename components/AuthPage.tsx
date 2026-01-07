import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language, UserRole, AuthMode } from '../types';

interface AuthPageProps {
  lang: Language;
  initialMode: AuthMode;
  onAuthenticate: (role: UserRole) => void;
  setLang: (lang: Language) => void;
  onBack: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ lang, initialMode, onAuthenticate, setLang, onBack }) => {
  const t = TRANSLATIONS[lang];
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [role, setRole] = useState<UserRole>('student');
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate backend auth
    setTimeout(() => {
        // If signing up, it is ALWAYS a student (professors handed accounts)
        const finalRole = mode === 'signup' ? 'student' : role;
        onAuthenticate(finalRole);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-hq-950 flex flex-col font-sans text-slate-200 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-hq-accent/5 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]"></div>
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
      </div>

      {/* Header */}
      <header className="p-6 flex justify-between items-center relative z-20">
         <div onClick={onBack} className="flex items-center space-x-2 cursor-pointer group">
            <div className="w-8 h-8 bg-hq-accent rounded-sm flex items-center justify-center shadow-neon-sm group-hover:shadow-neon transition-shadow">
              <span className="text-hq-950 font-bold text-xl">E</span>
            </div>
            <span className="text-xl tracking-tight font-light text-white">Exec<span className="font-semibold text-hq-accent">Fluent</span></span>
         </div>
         
         <div className="flex items-center space-x-1 bg-hq-900/80 backdrop-blur rounded-full p-1 border border-hq-700">
              {(['en', 'zh', 'jp', 'kr'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 text-xs font-bold rounded-full transition-all duration-300 ${lang === l ? 'bg-hq-accent text-hq-950' : 'text-slate-400 hover:text-white'}`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
         </div>
      </header>

      {/* Auth Card */}
      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-md bg-hq-900/60 backdrop-blur-md border border-hq-800 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
            {/* Top Border Glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-hq-accent to-transparent"></div>
            
            <div className="text-center mb-8">
                <h2 className="text-3xl font-light text-white mb-2 tracking-wide">
                    {mode === 'login' ? t.login : t.createAccount}
                </h2>
                <p className="text-sm text-slate-400">
                    {mode === 'login' ? t.welcome : 'Join the elite network.'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Mode: Login -> Role Selection */}
                {mode === 'login' && (
                    <div className="grid grid-cols-2 gap-2 bg-hq-950/50 p-1 rounded-lg border border-hq-800 mb-6">
                        <button
                          type="button"
                          onClick={() => setRole('student')}
                          className={`py-2 text-sm font-medium rounded-md transition-all ${role === 'student' ? 'bg-hq-800 text-white border border-hq-700 shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                          {t.student}
                        </button>
                        <button
                          type="button"
                          onClick={() => setRole('professor')}
                          className={`py-2 text-sm font-medium rounded-md transition-all ${role === 'professor' ? 'bg-hq-800 text-white border border-hq-700 shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                          {t.professor}
                        </button>
                    </div>
                )}

                {/* Mode: Signup -> Name Input */}
                {mode === 'signup' && (
                    <div className="space-y-1">
                        <label className="text-xs text-hq-accent uppercase font-bold tracking-wider ml-1">{t.nameLabel}</label>
                        <input 
                            type="text" 
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-hq-950 border border-hq-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-hq-accent focus:ring-1 focus:ring-hq-accent/50 transition-all placeholder-slate-600"
                            placeholder="Alex Chen"
                        />
                    </div>
                )}

                <div className="space-y-1">
                    <label className="text-xs text-hq-accent uppercase font-bold tracking-wider ml-1">{t.emailLabel}</label>
                    <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-hq-950 border border-hq-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-hq-accent focus:ring-1 focus:ring-hq-accent/50 transition-all placeholder-slate-600"
                        placeholder="executive@company.com"
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-xs text-hq-accent uppercase font-bold tracking-wider ml-1">{t.passwordLabel}</label>
                    <input 
                        type="password" 
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-hq-950 border border-hq-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-hq-accent focus:ring-1 focus:ring-hq-accent/50 transition-all placeholder-slate-600"
                        placeholder="••••••••"
                    />
                </div>

                {/* Professor Note on Login */}
                {mode === 'login' && role === 'professor' && (
                    <div className="p-3 bg-blue-900/20 border border-blue-500/30 rounded text-xs text-blue-200">
                        {t.profNote}
                    </div>
                )}

                {/* Signup Role Note */}
                {mode === 'signup' && (
                     <div className="p-3 bg-hq-accent/5 border border-hq-accent/20 rounded text-xs text-hq-accent/80">
                        Signing up creates a <strong>Student</strong> account. Professors must use provided credentials.
                    </div>
                )}

                <button 
                    type="submit"
                    className="w-full py-4 bg-hq-accent text-hq-950 font-bold text-lg rounded-lg shadow-neon-sm hover:shadow-neon hover:scale-[1.02] transition-all mt-4"
                >
                    {mode === 'login' ? t.signIn : t.createAccount}
                </button>

            </form>

            <div className="mt-8 text-center">
                <p className="text-sm text-slate-500">
                    {mode === 'login' ? t.noAccount : t.hasAccount}{' '}
                    <button 
                        onClick={() => {
                            setMode(mode === 'login' ? 'signup' : 'login');
                            setRole('student'); // Reset role default
                            setEmail('');
                            setPassword('');
                        }}
                        className="text-hq-accent hover:underline font-medium ml-1"
                    >
                        {mode === 'login' ? t.signup : t.login}
                    </button>
                </p>
            </div>

        </div>
      </main>
    </div>
  );
};

export default AuthPage;