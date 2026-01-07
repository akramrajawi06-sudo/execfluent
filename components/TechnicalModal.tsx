import React from 'react';
import { SQL_SCHEMA, PRIVACY_STRATEGY } from '../constants';

interface TechnicalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TechnicalModal: React.FC<TechnicalModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="bg-hq-900 w-full max-w-4xl max-h-[90vh] rounded-xl border border-hq-accent/30 shadow-[0_0_30px_rgba(0,0,0,0.5)] flex flex-col relative overflow-hidden">
        
        {/* Top Glow */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-hq-accent to-transparent"></div>

        <div className="flex justify-between items-center p-6 border-b border-hq-800 bg-hq-950/50">
          <h2 className="text-2xl font-light text-white flex items-center gap-3">
             <span className="w-2 h-2 rounded-full bg-hq-accent shadow-neon"></span>
             System Architecture & Compliance
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin scrollbar-thumb-hq-700 scrollbar-track-hq-900">
          <section>
            <h3 className="text-xl text-hq-accent mb-4 pl-3 border-l-2 border-hq-accent">Database Schema (PostgreSQL)</h3>
            <div className="bg-hq-950 p-4 rounded-lg border border-hq-800 shadow-inner">
              <pre className="text-xs sm:text-sm text-green-400 font-mono overflow-x-auto leading-relaxed">
                {SQL_SCHEMA}
              </pre>
            </div>
            <p className="text-sm text-slate-500 mt-2 font-mono">
              > Note: The schema utilizes UUIDs for sharding compatibility and localized ENUMs for strict region adherence.
            </p>
          </section>

          <section>
            <h3 className="text-xl text-hq-accent mb-4 pl-3 border-l-2 border-hq-accent">GDPR & PIPL Strategy</h3>
            <div className="bg-hq-950 p-6 rounded-lg border border-hq-800 shadow-inner text-slate-300 prose prose-invert max-w-none">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                {PRIVACY_STRATEGY}
              </pre>
            </div>
          </section>
        </div>

        <div className="p-6 border-t border-hq-800 bg-hq-950/50 flex justify-end">
          <button onClick={onClose} className="px-8 py-2 bg-hq-800 text-white rounded hover:bg-hq-700 border border-hq-700 hover:border-hq-500 transition-all">Close Console</button>
        </div>
      </div>
    </div>
  );
};

export default TechnicalModal;