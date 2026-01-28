
import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

// --- TIPOS ---
type Language = 'en' | 'es';

interface Principle {
  id: string;
  title: string;
  description: string;
  icon: string;
}

interface Domain {
  id: string;
  title: string;
  description: string;
  subtopics: string[];
  icon: string;
  category: 'people' | 'process' | 'business';
}

interface FocusArea {
  id: string;
  title: string;
  description: string;
}

interface Question {
  id: string;
  category: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface AppContent {
  nav: { home: string; domains: string; quizzes: string; language: string; };
  hero: { title: string; subtitle: string; cta: string; };
  principlesTitle: string;
  domainsTitle: string;
  focusAreasTitle: string;
  quiz: { selectCategory: string; start: string; next: string; finish: string; score: string; restart: string; };
}

// --- CONTENIDO (CONSTANTES) ---
const CONTENT: Record<Language, AppContent> = {
  en: {
    nav: { home: 'Home', domains: 'Domains', quizzes: 'Exam Simulator', language: 'Español' },
    hero: {
      title: 'Master PMBOK 8',
      subtitle: 'The ultimate preparation guide for the PMP exam, centered on the new 8th edition framework: 6 Principles, 7 Domains, and 40 Processes.',
      cta: 'Start Learning'
    },
    principlesTitle: 'The 6 Core Principles',
    domainsTitle: 'Performance Domains',
    focusAreasTitle: 'Focus Areas (40 Processes)',
    quiz: {
      selectCategory: 'Select a Knowledge Area',
      start: 'Start Quiz',
      next: 'Next Question',
      finish: 'See Results',
      score: 'Your final score',
      restart: 'Try Again'
    }
  },
  es: {
    nav: { home: 'Inicio', domains: 'Dominios', quizzes: 'Simulador', language: 'English' },
    hero: {
      title: 'Domina el PMBOK 8',
      subtitle: 'La guía definitiva para el examen PMP, centrada en el nuevo marco de la 8ª edición: 6 Principios, 7 Dominios y 40 Procesos.',
      cta: 'Empezar ahora'
    },
    principlesTitle: 'Los 6 Principios Fundamentales',
    domainsTitle: 'Dominios de Desempeño',
    focusAreasTitle: 'Áreas de Enfoque (40 Procesos)',
    quiz: {
      selectCategory: 'Selecciona un Área de Conocimiento',
      start: 'Comenzar Test',
      next: 'Siguiente',
      finish: 'Ver Resultados',
      score: 'Tu puntuación final',
      restart: 'Reiniciar'
    }
  }
};

const PRINCIPLES: Record<Language, Principle[]> = {
  en: [
    { id: 'p1', icon: 'fa-gem', title: 'Value Delivery', description: 'Focus on delivering outcomes, not just outputs.' },
    { id: 'p2', icon: 'fa-users-gear', title: 'Systems Thinking', description: 'Recognize, evaluate, and respond to system interactions.' },
    { id: 'p3', icon: 'fa-handshake', title: 'Leadership', description: 'Demonstrate leadership behaviors regardless of role.' },
    { id: 'p4', icon: 'fa-arrows-spin', title: 'Adaptability', description: 'Tailor based on context and maintain resilience.' },
    { id: 'p5', icon: 'fa-shield-halved', title: 'Quality', description: 'Build quality into processes and deliverables.' },
    { id: 'p6', icon: 'fa-route', title: 'Complexity', description: 'Navigate complexity using knowledge and experience.' }
  ],
  es: [
    { id: 'p1', icon: 'fa-gem', title: 'Entrega de Valor', description: 'Enfoque en entregar resultados, no solo productos.' },
    { id: 'p2', icon: 'fa-users-gear', title: 'Pensamiento Sistémico', description: 'Reconocer y responder a las interacciones del sistema.' },
    { id: 'p3', icon: 'fa-handshake', title: 'Liderazgo', description: 'Demostrar comportamientos de liderazgo en cualquier rol.' },
    { id: 'p4', icon: 'fa-arrows-spin', title: 'Adaptabilidad', description: 'Adaptar según el contexto y mantener la resiliencia.' },
    { id: 'p5', icon: 'fa-shield-halved', title: 'Calidad', description: 'Integrar la calidad en los procesos y entregables.' },
    { id: 'p6', icon: 'fa-route', title: 'Complejidad', description: 'Navegar la complejidad usando conocimiento y experiencia.' }
  ]
};

const DOMAINS: Record<Language, Domain[]> = {
  en: [
    { id: 'd1', category: 'people', icon: 'fa-users', title: 'Stakeholders', description: 'Effective engagement and management.', subtopics: ['Identification', 'Prioritization', 'Engagement Strategies'] },
    { id: 'd2', category: 'people', icon: 'fa-people-group', title: 'Team', description: 'Leadership and high performance.', subtopics: ['Culture', 'Emotional Intelligence', 'Mentoring'] },
    { id: 'd3', category: 'process', icon: 'fa-diagram-project', title: 'Planning', description: 'Holistic approach to project roadmap.', subtopics: ['Estimation', 'Scheduling', 'Resource Allocation'] },
    { id: 'd4', category: 'process', icon: 'fa-microchip', title: 'Project Work', description: 'Executing and managing the project.', subtopics: ['Procurement', 'Communications', 'Physical Resources'] },
    { id: 'd5', category: 'process', icon: 'fa-truck-ramp-box', title: 'Delivery', description: 'Focus on quality and benefits.', subtopics: ['Scope', 'Quality Management', 'Requirements'] },
    { id: 'd6', category: 'process', icon: 'fa-gauge-high', title: 'Measurement', description: 'Data-driven decision making.', subtopics: ['KPIs', 'Metrics', 'Dashboards'] },
    { id: 'd7', category: 'business', icon: 'fa-cloud-sun', title: 'Uncertainty', description: 'Risk and opportunity management.', subtopics: ['Threats', 'Opportunities', 'Volatility'] }
  ],
  es: [
    { id: 'd1', category: 'people', icon: 'fa-users', title: 'Interesados', description: 'Involucramiento y gestión eficaz.', subtopics: ['Identificación', 'Priorización', 'Estrategias de Compromiso'] },
    { id: 'd2', category: 'people', icon: 'fa-people-group', title: 'Equipo', description: 'Liderazgo y alto desempeño.', subtopics: ['Cultura', 'Inteligencia Emocional', 'Mentoría'] },
    { id: 'd3', category: 'process', icon: 'fa-diagram-project', title: 'Planificación', description: 'Enfoque holístico de la hoja de ruta.', subtopics: ['Estimación', 'Cronograma', 'Asignación de Recursos'] },
    { id: 'd4', category: 'process', icon: 'fa-microchip', title: 'Trabajo del Proyecto', description: 'Ejecución y gestión del proyecto.', subtopics: ['Adquisiciones', 'Comunicaciones', 'Recursos Físicos'] },
    { id: 'd5', category: 'process', icon: 'fa-truck-ramp-box', title: 'Entrega', description: 'Enfoque en calidad y beneficios.', subtopics: ['Alcance', 'Gestión de Calidad', 'Requisitos'] },
    { id: 'd6', category: 'process', icon: 'fa-gauge-high', title: 'Medición', description: 'Toma de decisiones basada en datos.', subtopics: ['KPIs', 'Métricas', 'Tableros'] },
    { id: 'd7', category: 'business', icon: 'fa-cloud-sun', title: 'Incertidumbre', description: 'Gestión de riesgos y oportunidades.', subtopics: ['Amenazas', 'Oportunidades', 'Volatilidad'] }
  ]
};

const FOCUS_AREAS: Record<Language, FocusArea[]> = {
  en: [
    { id: 'f1', title: 'Strategic Alignment', description: 'Connecting project goals with business AI and sustainability trends.' },
    { id: 'f2', title: 'Hybrid Methodology', description: 'Tailoring predictive and agile processes for maximum efficiency.' },
    { id: 'f3', title: 'Governance & Compliance', description: 'Adhering to ethical standards and organizational oversight.' },
    { id: 'f4', title: 'Technology Integration', description: 'Leveraging AI and automation tools for project success.' },
    { id: 'f5', title: 'Benefits Realization', description: 'Ensuring the project provides the expected ROI and value.' }
  ],
  es: [
    { id: 'f1', title: 'Alineación Estratégica', description: 'Conectar metas del proyecto con tendencias de IA y sostenibilidad.' },
    { id: 'f2', title: 'Metodología Híbrida', description: 'Adaptar procesos predictivos y ágiles para máxima eficiencia.' },
    { id: 'f3', title: 'Gobernanza y Cumplimiento', description: 'Cumplir con estándares éticos y supervisión organizacional.' },
    { id: 'f4', title: 'Integración Tecnológica', description: 'Aprovechar herramientas de IA y automatización para el éxito.' },
    { id: 'f5', title: 'Realización de Beneficios', description: 'Asegurar que el proyecto provea el ROI y valor esperado.' }
  ]
};

const QUESTIONS: Record<Language, Record<string, Question[]>> = {
  en: {
    'Risk Management': [
      { id: 'q1', category: 'Risk', text: 'Which principle focuses on recognizing and responding to system interactions?', options: ['Value Delivery', 'Systems Thinking', 'Quality', 'Complexity'], correctAnswer: 1, explanation: 'Systems thinking is about understanding how components interact within the whole.' },
      { id: 'q2', category: 'Risk', text: 'In PMBOK 8, what is the primary focus of the Uncertainty Domain?', options: ['Detailed Scheduling', 'Risk and Opportunity management', 'Stakeholder engagement', 'Procurement'], correctAnswer: 1, explanation: 'Uncertainty covers the broad spectrum of risks and opportunities.' }
    ],
    'People & Teams': [
      { id: 'q1', category: 'People', text: 'A team member is underperforming due to a personal issue. Which domain handles this?', options: ['Planning', 'Team', 'Stakeholders', 'Measurement'], correctAnswer: 1, explanation: 'The Team domain focuses on leadership, culture, and supporting team members.' }
    ]
  },
  es: {
    'Gestión de Riesgos': [
      { id: 'q1', category: 'Riesgos', text: '¿Qué principio se enfoca en reconocer y responder a las interacciones del sistema?', options: ['Entrega de Valor', 'Pensamiento Sistémico', 'Calidad', 'Complejidad'], correctAnswer: 1, explanation: 'El pensamiento sistémico trata de entender cómo interactúan los componentes en el conjunto.' },
      { id: 'q2', category: 'Riesgos', text: 'En el PMBOK 8, ¿cuál es el enfoque principal del Dominio de Incertidumbre?', options: ['Cronograma Detallado', 'Gestión de Riesgos y Oportunidades', 'Compromiso de Interesados', 'Adquisiciones'], correctAnswer: 1, explanation: 'La incertidumbre cubre el espectro de riesgos y oportunidades.' }
    ],
    'Personas y Equipos': [
      { id: 'q1', category: 'Personas', text: 'Un miembro del equipo no rinde por un problema personal. ¿Qué dominio maneja esto?', options: ['Planificación', 'Equipo', 'Interesados', 'Medición'], correctAnswer: 1, explanation: 'El dominio de Equipo se enfoca en liderazgo, cultura y apoyo a los miembros.' }
    ]
  }
};

// --- COMPONENTES ---

const Navbar = ({ content, setView, toggleLang }) => (
  <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
    <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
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
    <button onClick={toggleLang} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2">
      <i className="fas fa-globe"></i> {content.nav.language}
    </button>
  </nav>
);

const Landing = ({ content, principles, focusAreas, setView }) => (
  <div className="animate-fade-in">
    <section className="bg-gradient-to-br from-indigo-900 to-indigo-700 text-white py-20 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">{content.hero.title}</h1>
        <p className="text-xl md:text-2xl text-indigo-100 mb-10 opacity-90">{content.hero.subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => setView('domains')} className="bg-white text-indigo-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg">{content.hero.cta}</button>
          <button onClick={() => setView('quiz')} className="bg-indigo-600/50 backdrop-blur-sm border border-indigo-400 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-600 transition-all shadow-lg">
            <i className="fas fa-play-circle mr-2"></i> {content.nav.quizzes}
          </button>
        </div>
      </div>
    </section>
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 text-slate-800 underline decoration-indigo-500 decoration-4 underline-offset-8">{content.principlesTitle}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {principles.map(p => (
          <div key={p.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="text-indigo-600 text-3xl mb-4"><i className={`fas ${p.icon}`}></i></div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">{p.title}</h3>
            <p className="text-slate-600 leading-relaxed">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
    <section className="bg-slate-100 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">{content.focusAreasTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {focusAreas.map(f => (
            <div key={f.id} className="bg-white p-6 rounded-xl border-l-4 border-indigo-500 shadow-sm flex gap-4 items-start">
              <div className="bg-indigo-100 text-indigo-600 w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0 font-bold">{f.id.replace('f', '')}</div>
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

const DomainSection = ({ content, domains }) => {
  const groups = {
    people: domains.filter(d => d.category === 'people'),
    process: domains.filter(d => d.category === 'process'),
    business: domains.filter(d => d.category === 'business')
  };
  return (
    <div className="max-w-7xl mx-auto py-12 px-6 animate-fade-in">
      <h2 className="text-4xl font-extrabold text-slate-900 mb-12 text-center">{content.domainsTitle}</h2>
      {Object.entries(groups).map(([category, items]) => (
        <div key={category} className="mb-16">
          <h3 className="text-2xl font-bold text-indigo-700 capitalize mb-8 flex items-center gap-3">
            <span className="w-8 h-1 bg-indigo-700 rounded-full"></span> {category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map(d => (
              <div key={d.id} className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:border-indigo-300 transition-all group">
                <div className="bg-indigo-50 text-indigo-600 text-2xl w-14 h-14 flex items-center justify-center rounded-xl mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all"><i className={`fas ${d.icon}`}></i></div>
                <h4 className="text-xl font-bold mb-3 text-slate-900">{d.title}</h4>
                <p className="text-slate-600 mb-6">{d.description}</p>
                <div className="space-y-2">
                  {d.subtopics.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-slate-500"><i className="fas fa-check text-indigo-400"></i> {s}</div>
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

const Quiz = ({ content, lang, category, categories, onSelectCategory }) => {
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
    if (idx === questions[currentIdx].correctAnswer) setScore(prev => prev + 1);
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

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6 text-center animate-fade-in">
        <h2 className="text-3xl font-bold mb-8 text-slate-900">{content.quiz.selectCategory}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map(cat => (
            <button key={cat} onClick={() => onSelectCategory(cat)} className="bg-white border-2 border-slate-200 p-6 rounded-2xl hover:border-indigo-600 hover:bg-indigo-50 transition-all font-bold text-slate-700">{cat}</button>
          ))}
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-6 text-center animate-fade-in">
        <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100">
          <div className="text-6xl mb-6 text-indigo-600"><i className="fas fa-trophy"></i></div>
          <h2 className="text-3xl font-bold mb-2 text-slate-900">{content.quiz.score}</h2>
          <p className="text-6xl font-black text-indigo-600 mb-8">{score} / {questions.length}</p>
          <button onClick={() => location.reload()} className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md">{content.quiz.restart}</button>
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto py-12 px-6 animate-fade-in">
      <div className="mb-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-bold text-indigo-600 uppercase tracking-widest">{category}</span>
          <span className="text-sm font-medium text-slate-500">{currentIdx + 1} / {questions.length}</span>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden"><div className="bg-indigo-600 h-full transition-all duration-500" style={{ width: `${progress}%` }}></div></div>
      </div>
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100 mb-6">
        <h3 className="text-2xl font-bold text-slate-900 mb-8 leading-relaxed">{q.text}</h3>
        <div className="space-y-4">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.correctAnswer;
            const isSelected = idx === selectedAnswer;
            let style = "border-slate-200 hover:border-indigo-400 hover:bg-indigo-50";
            if (selectedAnswer !== null) {
              if (isCorrect) style = "bg-green-50 border-green-500";
              else if (isSelected) style = "bg-red-50 border-red-500";
            }
            return (
              <button key={idx} disabled={selectedAnswer !== null} onClick={() => handleAnswer(idx)} className={`w-full text-left p-5 rounded-xl border-2 transition-all flex items-center gap-4 ${style}`}>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 font-bold ${isSelected ? 'bg-indigo-600 text-white border-indigo-600' : 'text-slate-400'}`}>{String.fromCharCode(65 + idx)}</div>
                <span className="font-medium text-slate-700">{opt}</span>
              </button>
            );
          })}
        </div>
        {showExplanation && (
          <div className="mt-8 p-6 bg-indigo-50 rounded-2xl border-l-4 border-indigo-500 animate-fade-in">
            <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2"><i className="fas fa-circle-info"></i> Explanation</h4>
            <p className="text-indigo-800 italic leading-relaxed">{q.explanation}</p>
          </div>
        )}
      </div>
      {selectedAnswer !== null && <div className="flex justify-end"><button onClick={nextQuestion} className="bg-indigo-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg flex items-center gap-3 group">{currentIdx + 1 === questions.length ? content.quiz.finish : content.quiz.next} <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i></button></div>}
    </div>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800 mt-auto text-center md:text-left">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 text-white p-1 rounded-md text-xs"><i className="fas fa-book-open"></i></div>
        <span className="font-bold text-white tracking-tight">PMP Mastery 8</span>
      </div>
      <p className="text-sm">© {new Date().getFullYear()} - PMP Prep based on PMBOK 8 Framework.</p>
      <div className="flex gap-6 text-xl">
        <a href="#" className="hover:text-white transition-colors"><i className="fab fa-linkedin"></i></a>
        <a href="#" className="hover:text-white transition-colors"><i className="fab fa-github"></i></a>
      </div>
    </div>
  </footer>
);

// --- APP PRINCIPAL ---

const App = () => {
  const [lang, setLang] = useState<Language>('es');
  const [view, setView] = useState<'home' | 'domains' | 'quiz'>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const content = CONTENT[lang];
  const principles = PRINCIPLES[lang];
  const domains = DOMAINS[lang];
  const focusAreas = FOCUS_AREAS[lang];
  const quizGroups = Object.keys(QUESTIONS[lang]);

  const toggleLang = () => setLang(prev => (prev === 'en' ? 'es' : 'en'));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar content={content} setView={setView} toggleLang={toggleLang} />
      <main className="flex-grow">
        {view === 'home' && <Landing content={content} principles={principles} focusAreas={focusAreas} setView={setView} />}
        {view === 'domains' && <DomainSection content={content} domains={domains} />}
        {view === 'quiz' && <Quiz content={content} lang={lang} category={selectedCategory} categories={quizGroups} onSelectCategory={setSelectedCategory} />}
      </main>
      <Footer />
    </div>
  );
};

// --- RENDERIZADO ---
const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(<App />);
}
