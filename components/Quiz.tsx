
import React, { useState } from 'react';
import { AppContent, Language } from '../types.ts';
import { QUESTIONS } from '../constants.tsx';

interface QuizProps {
  content: AppContent;
  lang: Language;
  category: string | null;
  categories: string[];
  onSelectCategory: (cat: string) => void;
}

const Quiz: React.FC<QuizProps> = ({ content, lang, category, categories, onSelectCategory }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = category ? QUESTIONS[lang][category] : [];

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    setShowExplanation(true);
    if (idx === questions[currentIdx].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setFinished(true);
    }
  };

  const reset = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setFinished(false);
  };

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6 text-center animate-in zoom-in-95 duration-300">
        <h2 className="text-3xl font-bold mb-8 text-slate-900">{content.quiz.selectCategory}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className="bg-white border-2 border-slate-200 p-6 rounded-2xl hover:border-indigo-600 hover:bg-indigo-50 transition-all font-bold text-slate-700"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-6 text-center animate-in scale-90 duration-500">
        <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100">
          <div className="text-6xl mb-6 text-indigo-600">
            <i className="fas fa-trophy"></i>
          </div>
          <h2 className="text-3xl font-bold mb-2 text-slate-900">{content.quiz.score}</h2>
          <p className="text-6xl font-black text-indigo-600 mb-8">{score} / {questions.length}</p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={reset}
              className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md"
            >
              {content.quiz.restart}
            </button>
            <button 
              onClick={() => location.reload()}
              className="bg-slate-200 text-slate-700 px-8 py-3 rounded-xl font-bold hover:bg-slate-300 transition-all"
            >
              {content.nav.home}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  const progress = questions.length > 0 ? ((currentIdx + 1) / questions.length) * 100 : 0;

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <div className="mb-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-bold text-indigo-600 uppercase tracking-widest">{category}</span>
          <span className="text-sm font-medium text-slate-500">{currentIdx + 1} / {questions.length}</span>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-600 h-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100 mb-6">
        <h3 className="text-2xl font-bold text-slate-900 mb-8 leading-relaxed">
          {q.text}
        </h3>

        <div className="space-y-4">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.correctAnswer;
            const isSelected = idx === selectedAnswer;
            let bgColor = "bg-white";
            let borderColor = "border-slate-200";

            if (selectedAnswer !== null) {
              if (isCorrect) {
                bgColor = "bg-green-50";
                borderColor = "border-green-500";
              } else if (isSelected) {
                bgColor = "bg-red-50";
                borderColor = "border-red-500";
              }
            } else {
              borderColor = "hover:border-indigo-400 hover:bg-indigo-50";
            }

            return (
              <button
                key={idx}
                disabled={selectedAnswer !== null}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left p-5 rounded-xl border-2 transition-all flex items-center gap-4 ${bgColor} ${borderColor} ${selectedAnswer === null ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 font-bold ${isSelected ? 'bg-indigo-600 text-white border-indigo-600' : 'text-slate-400'}`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="font-medium text-slate-700">{opt}</span>
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="mt-8 p-6 bg-indigo-50 rounded-2xl border-l-4 border-indigo-500 animate-in slide-in-from-top-4 duration-300">
            <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
              <i className="fas fa-circle-info"></i> Explanation
            </h4>
            <p className="text-indigo-800 italic leading-relaxed">{q.explanation}</p>
          </div>
        )}
      </div>

      <div className="flex justify-end">
        {selectedAnswer !== null && (
          <button 
            onClick={nextQuestion}
            className="bg-indigo-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg flex items-center gap-3 group"
          >
            {currentIdx + 1 === questions.length ? content.quiz.finish : content.quiz.next}
            <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
