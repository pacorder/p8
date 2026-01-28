
import React, { useState } from 'react';
import { CONTENT, PRINCIPLES, DOMAINS, FOCUS_AREAS, QUESTIONS } from './constants.tsx';
import { Language } from './types.ts';
import Navbar from './components/Navbar.tsx';
import Landing from './components/Landing.tsx';
import DomainSection from './components/DomainSection.tsx';
import Quiz from './components/Quiz.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('es');
  const [view, setView] = useState<'home' | 'domains' | 'quiz'>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const content = CONTENT[lang];
  const principles = PRINCIPLES[lang];
  const domains = DOMAINS[lang];
  const focusAreas = FOCUS_AREAS[lang];
  const quizGroups = Object.keys(QUESTIONS[lang]);

  const toggleLang = () => setLang(prev => (prev === 'en' ? 'es' : 'en'));

  const handleStartQuiz = (category: string) => {
    setSelectedCategory(category);
    setView('quiz');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        content={content} 
        setView={setView} 
        toggleLang={toggleLang} 
        currentLang={lang} 
      />
      
      <main className="flex-grow">
        {view === 'home' && (
          <Landing 
            content={content} 
            principles={principles} 
            focusAreas={focusAreas}
            setView={setView} 
          />
        )}
        
        {view === 'domains' && (
          <DomainSection 
            content={content} 
            domains={domains} 
          />
        )}
        
        {view === 'quiz' && (
          <Quiz 
            content={content} 
            lang={lang}
            category={selectedCategory}
            categories={quizGroups}
            onSelectCategory={handleStartQuiz}
          />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
