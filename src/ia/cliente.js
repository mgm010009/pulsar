// Única puerta a la IA (Claude, de Anthropic). Sin clave, la app funciona igual: solo se desactiva lo que necesita generar.
// La clave es de quien usa la app, se guarda solo en este dispositivo y por eso la llamada sale del navegador.
import { datos } from '../data/store.js';

export const MODELOS_IA = {
  'claude-opus-5-5': { nombre: 'Claude Opus 5.5', nota: 'El más cuidadoso (recomendado para lecciones)' },
  'claude-sonnet-5-5': { nombre: 'Claude Sonnet 5.5', nota: 'Más rápido y barato' },
};
export const hayIA = () => Boolean(datos().p.ajustes.iaClave);
const enCurso = new Map();

// Evita dos peticiones iguales a la vez.
export function pedir(clave, op) {
  if (enCurso.has(clave)) return enCurso.get(clave);
  const pr = llamar(op).finally(() => enCurso.delete(clave)); enCurso.set(clave, pr); return pr;
}

async function llamar({ sistema, mensaje, max = 16000, senal }) {
  const { iaClave, iaModelo = 'claude-opus-5-5' } = datos().p.ajustes;
  if (!iaClave) throw new Error('Falta la clave de IA. Añádela en Ajustes.');
  if (!navigator.onLine) throw new Error('Sin conexión. Lo demás de la app sigue funcionando.');
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  const c = new Anthropic({ apiKey: iaClave, dangerouslyAllowBrowser: true, maxRetries: 1 });
  try {
    const st = c.messages.stream({ model: iaModelo, max_tokens: max, system: sistema, messages: [{ role: 'user', content: mensaje }] }, { signal: senal });
    const r = await st.finalMessage();
    if (r.stop_reason === 'refusal') throw new Error('La IA ha rechazado esta petición. Prueba a plantearla de otra forma.');
    if (r.stop_reason === 'max_tokens') throw new Error('La respuesta se ha quedado a medias. Vuelve a intentarlo.');
    const texto = r.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    if (!texto.trim()) throw new Error('La IA no ha devuelto texto. Vuelve a intentarlo.');
    return texto;
  } catch (e) {
    if (e instanceof Anthropic.APIUserAbortError) throw Object.assign(new Error('Cancelado'), { cancelado: true });
    if (e instanceof Anthropic.AuthenticationError) throw new Error('La clave de IA no es válida. Revísala en Ajustes.');
    if (e instanceof Anthropic.RateLimitError) throw new Error('Has llegado al límite de peticiones. Espera un minuto.');
    if (e instanceof Anthropic.APIConnectionError) throw new Error('No se ha podido conectar con la IA. Revisa tu conexión.');
    if (e instanceof Anthropic.APIError) throw new Error(/credit|billing/i.test(e.message) ? 'Tu cuenta de IA no tiene saldo.' : `La IA ha devuelto un error (${e.status || 'desconocido'}).`);
    throw e;
  }
}

// Extrae el JSON de la respuesta (por si viene con texto alrededor).
export function leerJSON(texto) {
  const s = texto.replace(/```(json)?/g, '');
  const i = Math.min(...['{', '['].map((c) => s.indexOf(c)).filter((x) => x >= 0));
  const f = Math.max(s.lastIndexOf('}'), s.lastIndexOf(']'));
  if (!Number.isFinite(i) || f < i) throw new Error('La IA no ha devuelto el formato esperado. Vuelve a intentarlo.');
  return JSON.parse(s.slice(i, f + 1));
}
