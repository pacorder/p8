
import React from 'react';
import { AppContent, Domain } from '../types.ts';

interface DomainSectionProps {
  content: AppContent;
  domains: Domain[];
}

const DomainSection: React.FC<DomainSectionProps> = ({ content, domains }) => {
  const groups = {
    people: domains.filter(d => d.category === 'people'),
    process: domains.filter(d => d.category === 'process'),
    business: domains.filter(d => d.category === 'business')
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 animate-in slide-in-from-bottom-10 duration-500">
      <h2 className="text-4xl font-extrabold text-slate-900 mb-12 text-center">{content.domainsTitle}</h2>
      
      {Object.entries(groups).map(([category, items]) => (
        <div key={category} className="mb-16">
          <h3 className="text-2xl font-bold text-indigo-700 capitalize mb-8 flex items-center gap-3">
            <span className="w-8 h-1 bg-indigo-700 rounded-full"></span>
            {category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map(d => (
              <div key={d.id} className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:border-indigo-300 transition-all group">
                <div className="bg-indigo-50 text-indigo-600 text-2xl w-14 h-14 flex items-center justify-center rounded-xl mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <i className={`fas ${d.icon}`}></i>
                </div>
                <h4 className="text-xl font-bold mb-3 text-slate-900">{d.title}</h4>
                <p className="text-slate-600 mb-6">{d.description}</p>
                <div className="space-y-2">
                  {d.subtopics.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-slate-500">
                      <i className="fas fa-check text-indigo-400"></i>
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DomainSection;
