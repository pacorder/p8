
import React from 'react';
import { AppContent, Principle, FocusArea } from '../types.ts';

interface LandingProps {
  content: AppContent;
  principles: Principle[];
  focusAreas: FocusArea[];
  setView: (view: 'home' | 'domains' | 'quiz') => void;
}

const Landing: React.FC<LandingProps> = ({ content, principles, focusAreas, setView }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-900 to-indigo-700 text-white py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            {content.hero.title}
          </h1>
          <p className="text-xl md:text-2xl text-indigo-100 mb-10 opacity-90">
            {content.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setView('domains')}
              className="bg-white text-indigo-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg"
            >
              {content.hero.cta}
            </button>
            <button 
              onClick={() => setView('quiz')}
              className="bg-indigo-600/50 backdrop-blur-sm border border-indigo-400 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-600 transition-all shadow-lg"
            >
              <i className="fas fa-play-circle mr-2"></i> {content.nav.quizzes}
            </button>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-800 underline decoration-indigo-500 decoration-4 underline-offset-8">
          {content.principlesTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {principles.map((p) => (
            <div key={p.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="text-indigo-600 text-3xl mb-4">
                <i className={`fas ${p.icon}`}></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{p.title}</h3>
              <p className="text-slate-600 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Focus Areas Section */}
      <section className="bg-slate-100 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">
            {content.focusAreasTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((f) => (
              <div key={f.id} className="bg-white p-6 rounded-xl border-l-4 border-indigo-500 shadow-sm flex gap-4 items-start">
                <div className="bg-indigo-100 text-indigo-600 w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0">
                  <span className="font-bold">{f.id.replace('f', '')}</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">{f.title}</h4>
                  <p className="text-slate-600 text-sm">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
