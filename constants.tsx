
import { AppContent, Principle, Domain, FocusArea, Question } from './types.ts';

export const CONTENT: Record<'en' | 'es', AppContent> = {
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

export const PRINCIPLES: Record<'en' | 'es', Principle[]> = {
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

export const DOMAINS: Record<'en' | 'es', Domain[]> = {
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

export const FOCUS_AREAS: Record<'en' | 'es', FocusArea[]> = {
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

export const QUESTIONS: Record<'en' | 'es', Record<string, Question[]>> = {
  en: {
    'Risk': [
      { id: 'q1', category: 'Risk', text: 'Which principle focuses on recognizing and responding to system interactions?', options: ['Value Delivery', 'Systems Thinking', 'Quality', 'Complexity'], correctAnswer: 1, explanation: 'Systems thinking is about understanding how components interact within the whole.' },
      { id: 'q2', category: 'Risk', text: 'In PMBOK 8, what is the primary focus of the Uncertainty Domain?', options: ['Detailed Scheduling', 'Risk and Opportunity management', 'Stakeholder engagement', 'Procurement'], correctAnswer: 1, explanation: 'Uncertainty covers the broad spectrum of risks and opportunities.' }
    ],
    'People': [
      { id: 'q1', category: 'People', text: 'A team member is underperforming due to a personal issue. Which domain handles this?', options: ['Planning', 'Team', 'Stakeholders', 'Measurement'], correctAnswer: 1, explanation: 'The Team domain focuses on leadership, culture, and supporting team members.' }
    ]
  },
  es: {
    'Riesgos': [
      { id: 'q1', category: 'Riesgos', text: '¿Qué principio se enfoca en reconocer y responder a las interacciones del sistema?', options: ['Entrega de Valor', 'Pensamiento Sistémico', 'Calidad', 'Complejidad'], correctAnswer: 1, explanation: 'El pensamiento sistémico trata de entender cómo interactúan los componentes en el conjunto.' },
      { id: 'q2', category: 'Riesgos', text: 'En el PMBOK 8, ¿cuál es el enfoque principal del Dominio de Incertidumbre?', options: ['Cronograma Detallado', 'Gestión de Riesgos y Oportunidades', 'Compromiso de Interesados', 'Adquisiciones'], correctAnswer: 1, explanation: 'La incertidumbre cubre el espectro de riesgos y oportunidades.' }
    ],
    'Personas': [
      { id: 'q1', category: 'Personas', text: 'Un miembro del equipo no rinde por un problema personal. ¿Qué dominio maneja esto?', options: ['Planificación', 'Equipo', 'Interesados', 'Medición'], correctAnswer: 1, explanation: 'El dominio de Equipo se enfoca en liderazgo, cultura y apoyo a los miembros.' }
    ]
  }
};
