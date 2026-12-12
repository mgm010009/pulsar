import { useState } from 'react';
import { actualizar, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { cambiarIngles, cambiarPalabra, cambiarPregunta, diaVacio, HABITOS, habitosHechos, quedanPalabras, renovarPalabras } from '../../data/diario.js';
import { anadir } from '../../data/repaso.js';
import { AREAS_PREGUNTA, NIVEL_EVIDENCIA, TIPOS_VOCAB } from '../../content/areas.js';
import { Entreno } from './Calculo.jsx';
import { Vocabulario, Ingles } from './Palabras.jsx';
import { clave, fechaCorta } from '../../lib/util.js';
import { Anillo, T, useAviso, useNav, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

export const INFO_HABITOS = {
  vocab: { n: 'Palabras', i: 'palabra', c: '#4f8dff', largo: 'Vocabulario' },
  ingles: { n: 'Inglés', i: 'globo', c: '#2fd0e8' },
  calculo: { n: 'Mente', i: 'calculo', c: '#8f7dff', largo: 'Entreno mental' },
  pregunta: { n: 'Pregunta', i: 'pregunta', c: '#ffb547' },
};

export function Habitos({ fecha }) {
  const { p } = useDatos(); const nav = useNav();
  const d = p.dias[fecha] || diaVacio();
  const h = nav.habito;
  return (
    <div className="vista">
      <header className="cab">
        <div><div className="sup">Cuatro hábitos · {fechaCorta(fecha)}</div><h1>Hábitos</h1></div>
        <Anillo valor={habitosHechos(d)} total={4} t={54} grosor={5}><span className="num" style={{ fontSize: 15, fontWeight: 700 }}>{habitosHechos(d)}/4</span></Anillo>
      </header>
      <div className="segmentos" role="tablist">
        {HABITOS.map((k) => (
          <button key={k} role="tab" aria-selected={h === k} className={h === k ? 'on' : ''} onClick={() => nav.setHabito(k)}>
            <Icono n={INFO_HABITOS[k].i} t={17} />{INFO_HABITOS[k].n}{d.hecho?.[k] && <span className="hecho-dot" />}
          </button>
        ))}
      </div>
      <div key={h} style={{ marginTop: 16 }} className="entrada">
        {h === 'vocab' && <Vocabulario fecha={fecha} d={d} />}
        {h === 'ingles' && <Ingles fecha={fecha} d={d} />}
        {h === 'calculo' && <Entreno fecha={fecha} d={d} />}
        {h === 'pregunta' && <Pregunta fecha={fecha} d={d} />}
      </div>
    </div>
  );
}

// ——— Pregunta inesperada ———
function Pregunta({ fecha, d }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav(); const avisar = useAviso();
  const [nota, setNota] = useState(false); const [texto, setTexto] = useState('');
  const q = cat.preguntaPor.get(d.q);
  if (!q) return <Vacio icono="pregunta" titulo="Sin pregunta por ahora">Aún no hay preguntas en el repertorio.</Vacio>;
  const revelada = d.revelada;
  const fav = p.favoritos.q.includes(q.id);
  const revelar = () => actualizar((x) => { x.dias[fecha].revelada = true; x.dias[fecha].hecho.pregunta = true; });
  const guardarNota = () => { if (!texto.trim()) return; actualizar((x) => { x.notas.push({ id: `n${Date.now()}`, fecha, texto: texto.trim(), ref: `q:${q.id}`, titulo: q.q }); }); setTexto(''); setNota(false); avisar('Reflexión guardada en tu biblioteca'); };
  return (
    <>
      <article className="pregunta">
        <div className="entre">
          <span className="chip">{AREAS_PREGUNTA[q.a]}</span>
          <div className="fila" style={{ gap: 6 }}>
            <button className={`icono-btn ${fav ? 'on' : ''}`} aria-label="Guardar pregunta" onClick={() => actualizar((x) => { const l = x.favoritos.q; const i = l.indexOf(q.id); i >= 0 ? l.splice(i, 1) : l.push(q.id); })}><Icono n="estrella" t={18} /></button>
            <button className="icono-btn" aria-label="Otra pregunta" onClick={() => actualizar((x) => { if (!cambiarPregunta(x, fecha, cat)) avisar('No hay más preguntas nuevas.', 'mal'); })}><Icono n="cambiar" t={18} /></button>
            <button className="icono-btn" aria-label="Historial" onClick={() => nav.abrir('historialPreguntas')}><Icono n="libro" t={18} /></button>
          </div>
        </div>
        <h2 className="pregunta-q">{q.q}</h2>
        {!revelada ? (
          <>
            <p className="peq mut" style={{ marginTop: 14 }}>Dale una vuelta antes de leer la explicación: ¿qué crees que ocurre?</p>
            <button className="btn ancho" style={{ marginTop: 16 }} onClick={revelar}><Icono n="ojo" t={18} />Revelar explicación</button>
          </>
        ) : (
          <div className="pregunta-r">
            <span className={`evid ${q.nivel}`}>{NIVEL_EVIDENCIA[q.nivel]}</span>
            {q.r.map((x, i) => <p key={i}><T>{x}</T></p>)}
            <div className="idea"><Icono n="chispa" t={18} /><p><T>{q.idea}</T></p></div>
          </div>
        )}
      </article>
      {revelada && (nota ? (
        <div className="panel" style={{ marginTop: 12 }}>
          <label className="etq" style={{ marginTop: 0 }} htmlFor="refl">Tu reflexión (opcional)</label>
          <textarea id="refl" className="campo" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Una o dos líneas bastan" />
          <div className="fila" style={{ marginTop: 10, justifyContent: 'flex-end' }}><button className="btn-sec" onClick={() => setNota(false)}>Cancelar</button><button className="btn" onClick={guardarNota} disabled={!texto.trim()}>Guardar</button></div>
        </div>
      ) : <button className="btn-sec ancho" style={{ marginTop: 12, width: '100%' }} onClick={() => setNota(true)}><Icono n="nota" t={18} />Anotar una reflexión</button>)}
    </>
  );
}
