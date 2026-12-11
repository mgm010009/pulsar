// Las seis áreas de aprendizaje y las seis dimensiones de Evolución.
export const AREAS = {
  emocional: { nombre: 'Inteligencia emocional', largo: 'Inteligencia emocional, autocontrol y estoicismo', corto: 'Autocontrol', color: '#4f8dff', dim: 'autocontrol', simbolo: 'ola' },
  social: { nombre: 'Lenguaje corporal', largo: 'Lenguaje corporal y psicología social', corto: 'Social', color: '#2fd0e8', dim: 'comunicacion', simbolo: 'mirada' },
  critico: { nombre: 'Pensamiento crítico', largo: 'Pensamiento crítico y razonamiento', corto: 'Razonar', color: '#8f7dff', dim: 'critico', simbolo: 'balanza' },
  comunicacion: { nombre: 'Comunicación', largo: 'Comunicación, oratoria y carisma', corto: 'Comunicar', color: '#3fe0b0', dim: 'comunicacion', simbolo: 'voz' },
  psicologia: { nombre: 'Psicología', largo: 'Psicología y comportamiento humano', corto: 'Psicología', color: '#c08cff', dim: 'conocimiento', simbolo: 'mente' },
  fortaleza: { nombre: 'Fortaleza mental', largo: 'Fortaleza mental, mentalidad y motivación', corto: 'Fortaleza', color: '#ffb547', dim: 'fortaleza', simbolo: 'escudo' },
};
export const ORDEN_AREAS = ['emocional', 'social', 'critico', 'comunicacion', 'psicologia', 'fortaleza'];
// Área libre para programas creados con IA que no encajan en ninguna.
export const AREA_LIBRE = { nombre: 'Temas propios', largo: 'Temas que has añadido tú', corto: 'Propio', color: '#7fb4ff', dim: 'conocimiento', simbolo: 'brujula' };
export const area = (id) => AREAS[id] || AREA_LIBRE;

export const DIMENSIONES = {
  conocimiento: { nombre: 'Conocimiento', color: '#c08cff', que: 'Lecciones, conceptos guardados y programas completados.' },
  autocontrol: { nombre: 'Autocontrol', color: '#4f8dff', que: 'Lecciones y simulaciones de inteligencia emocional y estoicismo.' },
  comunicacion: { nombre: 'Comunicación', color: '#3fe0b0', que: 'Comunicación, oratoria, lenguaje corporal y vocabulario.' },
  critico: { nombre: 'Pensamiento crítico', color: '#8f7dff', que: 'Razonamiento, falacias, sesgos y cálculo mental.' },
  fortaleza: { nombre: 'Fortaleza mental', color: '#ffb547', que: 'Disciplina, constancia y gestión de la frustración.' },
  cultura: { nombre: 'Cultura general', color: '#2fd0e8', que: 'Preguntas del día, inglés y repasos.' },
};
export const ORDEN_DIM = ['conocimiento', 'autocontrol', 'comunicacion', 'critico', 'fortaleza', 'cultura'];

export const AREAS_PREGUNTA = { psicologia: 'Psicología', conducta: 'Comportamiento', filosofia: 'Filosofía', emociones: 'Emociones', sociedad: 'Sociedad', critico: 'Pensamiento crítico', ciencia: 'Ciencia', cultura: 'Cultura general' };
export const NIVEL_EVIDENCIA = { ciencia: 'Con respaldo científico', debate: 'Evidencia discutida', filosofia: 'Reflexión filosófica' };
export const TIPOS_VOCAB = { sust: 'sustantivo', adj: 'adjetivo', verbo: 'verbo', adv: 'adverbio', conector: 'conector', expresion: 'expresión', locucion: 'locución' };
export const CATS_VOCAB = { emociones: 'Emociones', personalidad: 'Personalidad', conducta: 'Conducta', pensamiento: 'Pensamiento', relaciones: 'Relaciones', discurso: 'Discurso', general: 'General' };
