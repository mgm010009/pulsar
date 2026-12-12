// Pronunciación con la voz del propio móvil (sin internet ni servicios externos).
export const hayVoz = () => typeof window !== 'undefined' && 'speechSynthesis' in window;
export function hablar(texto, lang = 'en-GB', velocidad = 0.9) {
  if (!hayVoz()) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = lang; u.rate = velocidad;
  const voces = speechSynthesis.getVoices();
  const v = voces.find((x) => x.lang === lang) || voces.find((x) => x.lang?.startsWith(lang.slice(0, 2)));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
  return true;
}
