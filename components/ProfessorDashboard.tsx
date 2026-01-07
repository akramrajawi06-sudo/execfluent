import React, { useState } from 'react';
import { MOCK_STUDENTS, MOCK_MATERIALS, TRANSLATIONS } from '../constants';
import { Language, Student } from '../types';
import { generateLessonPlan } from '../services/geminiService';

interface ProfessorDashboardProps {
  lang: Language;
}

const ProfessorDashboard: React.FC<ProfessorDashboardProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [aiPlan, setAiPlan] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const handleLaunchSession = (studentId: string) => {
    // In a real app, this would route to the /classroom/:sessionId
    alert(`Launching high-fidelity secure classroom for Student ID: ${studentId}`);
  };

  const handleGeneratePlan = async () => {
    if (!selectedStudent) return;
    setIsLoadingAi(true);
    const plan = await generateLessonPlan(
      "Quarterly Earnings Review", 
      selectedStudent.level, 
      selectedStudent.region
    );
    setAiPlan(plan);
    setIsLoadingAi(false);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-hq-900 border border-hq-700 p-6 rounded-xl shadow-lg hover:shadow-neon-sm transition-shadow">
          <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Active Students</h3>
          <p className="text-4xl font-light text-hq-accent drop-shadow-[0_0_5px_rgba(0,243,255,0.5)]">12</p>
        </div>
        <div className="bg-hq-900 border border-hq-700 p-6 rounded-xl shadow-lg">
          <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Hours Taught (WTD)</h3>
          <p className="text-4xl font-light text-white">24.5</p>
        </div>
        <div className="bg-hq-900 border border-hq-700 p-6 rounded-xl shadow-lg">
          <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Rating</h3>
          <p className="text-4xl font-light text-hq-accent drop-shadow-[0_0_5px_rgba(0,243,255,0.5)]">4.98</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Student List */}
        <div className="lg:col-span-2 bg-hq-900 border border-hq-700 rounded-xl overflow-hidden shadow-xl">
          <div className="p-6 border-b border-hq-700 flex justify-between items-center bg-hq-800/50">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-8 bg-hq-accent rounded-sm"></span>
              {t.students}
            </h2>
            <button className="text-sm text-hq-accent hover:text-white transition-colors uppercase tracking-wider font-medium">View All</button>
          </div>
          <div className="divide-y divide-hq-700/50">
            {MOCK_STUDENTS.map((student) => (
              <div key={student.id} className="p-6 flex items-center justify-between hover:bg-hq-800/40 transition-colors group">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                     <img src={student.avatar} alt={student.name} className="w-14 h-14 rounded-lg border border-hq-700 group-hover:border-hq-accent transition-colors object-cover" />
                     {/* Online Indicator */}
                     <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-hq-900 rounded-full"></span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-lg">{student.name}</h4>
                    <p className="text-sm text-slate-400">{student.company} <span className="text-hq-600 mx-1">|</span> <span className="text-hq-accent">{student.region}</span></p>
                    <div className="flex items-center mt-2 space-x-2">
                       {student.region === 'CN' && <span className="text-[10px] bg-red-500/10 text-red-400 px-2 py-0.5 rounded border border-red-500/20">ICP Verified</span>}
                       {student.region === 'KR' && <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">Edu-Care</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => { setSelectedStudent(student); setAiPlan(''); }}
                    className="px-4 py-2 text-sm text-slate-300 border border-hq-600 rounded hover:bg-hq-700 hover:text-white transition"
                  >
                    Manage
                  </button>
                  <button 
                    onClick={() => handleLaunchSession(student.id)}
                    className="px-5 py-2 text-sm bg-hq-accent hover:bg-white hover:text-hq-950 text-hq-950 font-bold rounded shadow-neon-sm hover:shadow-neon transition-all flex items-center"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                    {t.launchSession}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: AI Tools & Materials */}
        <div className="space-y-8">
          
          {/* AI Assistant */}
          <div className="bg-gradient-to-br from-hq-900 to-hq-800 border border-hq-accent/30 rounded-xl p-6 shadow-2xl relative overflow-hidden group">
             {/* Decorative glow */}
            <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-hq-accent/20 rounded-full blur-[60px] pointer-events-none group-hover:bg-hq-accent/30 transition-colors"></div>
            
            <h2 className="text-lg font-bold text-white mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2 text-hq-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              {t.aiAssistant}
            </h2>
            
            {!selectedStudent ? (
              <div className="text-center py-8 border-2 border-dashed border-hq-700 rounded-lg">
                 <p className="text-slate-500 text-sm">Select a student to generate a customized, <span className="text-hq-accent">Gemini-powered</span> lesson plan.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-sm text-slate-300 bg-hq-950/50 p-3 rounded border border-hq-700">
                  Target: <span className="font-semibold text-hq-accent">{selectedStudent.name}</span> ({selectedStudent.level})
                </div>
                <button 
                  onClick={handleGeneratePlan}
                  disabled={isLoadingAi}
                  className="w-full py-3 bg-hq-700 hover:bg-hq-600 text-white rounded font-medium text-sm transition-all disabled:opacity-50 flex justify-center items-center border border-hq-600 hover:border-hq-500"
                >
                  {isLoadingAi ? (
                    <span className="flex items-center gap-2">
                       <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                       Processing...
                    </span>
                  ) : t.generatePlan}
                </button>
                
                {aiPlan && (
                  <div className="mt-4 p-4 bg-hq-950 rounded border border-hq-700 h-64 overflow-y-auto text-xs text-slate-300 font-mono scrollbar-thin scrollbar-thumb-hq-700 scrollbar-track-transparent">
                    <pre className="whitespace-pre-wrap font-sans leading-relaxed">{aiPlan}</pre>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Materials */}
          <div className="bg-hq-900 border border-hq-700 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">{t.materials}</h2>
            <ul className="space-y-3">
              {MOCK_MATERIALS.map(m => (
                 <li key={m.id} className="flex items-center justify-between text-sm group cursor-pointer p-2 rounded hover:bg-hq-800 transition-colors">
                    <div className="flex items-center text-slate-300 group-hover:text-hq-accent transition-colors">
                      <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                      {m.title}
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 border border-hq-700 px-1.5 py-0.5 rounded">{m.type}</span>
                 </li>
              ))}
            </ul>
            <button className="w-full mt-4 py-2 border border-dashed border-hq-600 text-slate-400 text-sm rounded hover:border-hq-accent hover:text-hq-accent transition-colors hover:bg-hq-accent/5">
              + {t.uploadMaterial}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfessorDashboard;