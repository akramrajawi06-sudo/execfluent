import React from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface StudentDashboardProps {
  lang: Language;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-r from-hq-900 to-hq-800 rounded-2xl p-8 border border-hq-700 overflow-hidden shadow-2xl">
         <div className="absolute right-0 top-0 w-64 h-64 bg-hq-accent/10 blur-[80px] rounded-full"></div>
         <div className="relative z-10">
             <h2 className="text-3xl font-light text-white mb-2">{t.welcome} <span className="text-hq-accent font-semibold">Alex</span></h2>
             <p className="text-slate-400">Ready to master <span className="text-white">Financial English</span> today?</p>
         </div>
         <div className="mt-6 flex space-x-4 relative z-10">
            <div className="flex items-center space-x-2 text-sm text-hq-accent bg-hq-950/50 px-3 py-1.5 rounded border border-hq-700">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span>Next Session: In 2 Hours</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-300 bg-hq-950/50 px-3 py-1.5 rounded border border-hq-700">
                <span>Level: Advanced Business</span>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* My Progress / Learning Path */}
         <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-hq-accent rounded-sm"></span>
                    {t.myProgress}
                </h3>
            </div>

            {/* Timeline / Course List */}
            <div className="space-y-4">
                {[
                    { title: "Q3 Financial Reporting", status: "Completed", score: "98%", date: "Oct 12" },
                    { title: "Cross-Cultural Negotiations", status: "In Progress", score: "--", date: "Oct 15" },
                    { title: "Market Analysis Vocabulary", status: "Locked", score: "--", date: "Oct 20" },
                ].map((item, idx) => (
                    <div key={idx} className="bg-hq-900 border border-hq-800 p-5 rounded-xl flex items-center justify-between hover:border-hq-600 transition-colors group">
                        <div className="flex items-center space-x-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${item.status === 'Completed' ? 'bg-green-500/10 border-green-500/30 text-green-400' : item.status === 'In Progress' ? 'bg-hq-accent/10 border-hq-accent/30 text-hq-accent' : 'bg-hq-950 border-hq-800 text-slate-600'}`}>
                                {item.status === 'Completed' ? '✓' : item.status === 'In Progress' ? '▶' : '🔒'}
                            </div>
                            <div>
                                <h4 className={`font-medium ${item.status === 'Locked' ? 'text-slate-500' : 'text-white'}`}>{item.title}</h4>
                                <p className="text-xs text-slate-500">{item.status} • {item.date}</p>
                            </div>
                        </div>
                        {item.status !== 'Locked' && (
                             <button className="px-4 py-2 text-xs border border-hq-700 text-slate-300 rounded hover:bg-hq-800 hover:text-white transition-colors">
                                Review Material
                             </button>
                        )}
                    </div>
                ))}
            </div>
         </div>

         {/* Sidebar: Recommended Professors */}
         <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <span className="w-1.5 h-6 bg-hq-accent rounded-sm"></span>
                {t.findProfessor}
            </h3>
            
            <div className="bg-hq-900 border border-hq-800 rounded-xl p-5 space-y-4">
                {[
                    { name: "Prof. Sarah Jenkins", spec: "Finance", img: "https://picsum.photos/id/1011/100/100" },
                    { name: "Prof. Ken Tanaka", spec: "Tech Leadership", img: "https://picsum.photos/id/1025/100/100" }
                ].map((prof, idx) => (
                    <div key={idx} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-hq-800 transition-colors cursor-pointer border border-transparent hover:border-hq-700">
                        <img src={prof.img} alt={prof.name} className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1">
                            <h5 className="text-sm font-semibold text-white">{prof.name}</h5>
                            <p className="text-xs text-slate-400">{prof.spec}</p>
                        </div>
                        <button className="text-xs bg-hq-700 hover:bg-hq-600 text-white px-2 py-1 rounded">
                            Book
                        </button>
                    </div>
                ))}
                <button className="w-full text-center text-xs text-hq-accent hover:underline py-2">
                    View All Professors
                </button>
            </div>
            
            {/* Quick Actions */}
            <div className="bg-hq-900 border border-hq-800 rounded-xl p-5">
                <h4 className="text-sm font-semibold text-white mb-3">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-3">
                    <button className="p-3 bg-hq-950 border border-hq-700 rounded text-xs text-slate-300 hover:border-hq-accent hover:text-hq-accent transition-all">
                        Take Placement Test
                    </button>
                    <button className="p-3 bg-hq-950 border border-hq-700 rounded text-xs text-slate-300 hover:border-hq-accent hover:text-hq-accent transition-all">
                        View Certificate
                    </button>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default StudentDashboard;