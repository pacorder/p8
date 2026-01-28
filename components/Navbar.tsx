
import React from 'react';
import { AppContent, Language } from '../types.ts';

interface NavbarProps {
  content: AppContent;
  setView: (view: 'home' | 'domains' | 'quiz') => void;
  toggleLang: () => void;
  currentLang: Language;
}

const Navbar: React.FC<NavbarProps> = ({ content, setView, toggleLang, currentLang }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => setView('home')}
      >
        <div className="bg-indigo-600 text-white p-2 rounded-lg">
          <i className="fas fa-book-open"></i>
        </div>
        <span className="font-bold text-xl tracking-tight text-indigo-900">PMP Mastery <span className="text-indigo-600">8</span></span>
      </div>

      <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
        <button onClick={() => setView('home')} className="hover:text-indigo-600 transition-colors">{content.nav.home}</button>
        <button onClick={() => setView('domains')} className="hover:text-indigo-600 transition-colors">{content.nav.domains}</button>
        <button onClick={() => setView('quiz')} className="hover:text-indigo-600 transition-colors">{content.nav.quizzes}</button>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleLang}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2"
        >
          <i className="fas fa-globe"></i>
          {content.nav.language}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
