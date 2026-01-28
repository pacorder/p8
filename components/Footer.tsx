
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white p-1 rounded-md text-xs">
            <i className="fas fa-book-open"></i>
          </div>
          <span className="font-bold text-white tracking-tight">PMP Mastery 8</span>
        </div>
        
        <p className="text-sm">
          © {new Date().getFullYear()} - PMP Preparation App based on PMBOK 8 Framework.
        </p>

        <div className="flex gap-6 text-xl">
          <a href="#" className="hover:text-white transition-colors"><i className="fab fa-linkedin"></i></a>
          <a href="#" className="hover:text-white transition-colors"><i className="fab fa-github"></i></a>
          <a href="#" className="hover:text-white transition-colors"><i className="fas fa-envelope"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
