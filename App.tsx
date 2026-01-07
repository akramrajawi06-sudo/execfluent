import React, { useState } from 'react';
import ProfessorDashboard from './components/ProfessorDashboard';
import StudentDashboard from './components/StudentDashboard';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import TechnicalModal from './components/TechnicalModal';
import { TRANSLATIONS } from './constants';
import { Language, UserRole, AuthMode } from './types';

type ViewState = 'landing' | 'auth' | 'dashboard';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [view, setView] = useState<ViewState>('landing');
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [userRole, setUserRole] = useState<UserRole>('professor'); // Default, but set during auth
  const [showTechModal, setShowTechModal] = useState(false);
  
  const t = TRANSLATIONS[lang];

  // Handlers
  const handleGoToLogin = () => {
    setAuthMode('login');
    setView('auth');
  };

  const handleGoToSignup = () => {
    setAuthMode('signup');
    setView('auth');
  };

  const handleAuthenticate = (role: UserRole) => {
    setUserRole(role);
    setView('dashboard');
  };

  const handleLogout = () => {
    setView('landing');
  };

  // Render Logic
  if (view === 'landing') {
    return <LandingPage lang={lang} setLang={setLang} onLogin={handleGoToLogin} onSignup={handleGoToSignup} />;
  }

  if (view === 'auth') {
    return (
      <AuthPage 
        lang={lang} 
        initialMode={authMode} 
        setLang={setLang} 
        onAuthenticate={handleAuthenticate}
        onBack={() => setView('landing')} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-hq-950 flex flex-col font-sans text-slate-200">
      
      {/* Navigation */}
      <nav className="border-b border-hq-800 bg-hq-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer group" onClick={handleLogout}>
            <div className="w-8 h-8 bg-hq-accent rounded-sm flex items-center justify-center shadow-neon-sm group-hover:shadow-neon transition-shadow duration-300">
              <span className="text-hq-950 font-bold text-xl">E</span>
            </div>
            <span className="text-xl tracking-tight font-light text-white">Exec<span className="font-semibold text-hq-accent drop-shadow-[0_0_5px_rgba(0,243,255,0.8)]">Fluent</span></span>
          </div>

          <div className="flex items-center space-x-6">
            
            {/* Tech Specs Button (For Requirements) */}
            <button 
              onClick={() => setShowTechModal(true)}
              className="hidden md:flex items-center text-xs text-slate-400 hover:text-hq-accent transition-colors"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
              {t.techSpecs}
            </button>

            {/* Language Toggle */}
            <div className="flex items-center space-x-1 bg-hq-900 rounded p-1 border border-hq-700">
              {(['en', 'zh', 'jp', 'kr'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2 py-0.5 text-xs font-medium rounded transition-colors ${lang === l ? 'bg-hq-700 text-hq-accent shadow-neon-sm' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            {/* User Profile */}
            <div className="flex items-center space-x-3 pl-6 border-l border-hq-800">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-white font-medium">
                  {userRole === 'professor' ? 'Prof. Alexander Chen' : 'Alex Chen'}
                </p>
                <p className="text-xs text-hq-accent/80 capitalize">
                   {userRole === 'professor' ? 'Global Executive MBA' : 'Student • Advanced'}
                </p>
              </div>
              <img src="https://picsum.photos/id/1025/100/100" alt="Profile" className="w-9 h-9 rounded border border-hq-700 ring-1 ring-hq-accent/20" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 relative">
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-0 left-1/4 w-full h-[500px] bg-hq-accent/5 rounded-full blur-[120px] -translate-y-1/2"></div>
           <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px] translate-y-1/3"></div>
        </div>

        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-6 py-8">
             <div className="flex justify-between items-end mb-6">
                <div>
                   <h1 className="text-3xl font-light text-white tracking-wide">{t.dashboard}</h1>
                   <p className="text-hq-accent text-sm mt-1 flex items-center gap-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-hq-accent shadow-neon-sm"></span>
                     {t.welcome} {userRole === 'professor' ? 'Professor.' : 'Alex.'}
                   </p>
                </div>
                
                <div className="flex items-center space-x-2 text-xs bg-hq-900/50 px-3 py-1 rounded border border-hq-800">
                  <span className="text-slate-500">{t.role}:</span>
                  <span className="text-white font-medium capitalize">{userRole}</span>
                </div>
             </div>

             {userRole === 'professor' ? (
               <ProfessorDashboard lang={lang} />
             ) : (
               <StudentDashboard lang={lang} />
             )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-hq-800 bg-hq-950 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs text-slate-600">
          <p>&copy; 2024 ExecFluent Education Technology. All rights reserved.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <span>ICP License: 沪ICP备12345678号</span>
            <span>•</span>
            <span className="hover:text-hq-accent cursor-pointer transition-colors">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-hq-accent cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <TechnicalModal isOpen={showTechModal} onClose={() => setShowTechModal(false)} />
    </div>
  );
};

export default App;