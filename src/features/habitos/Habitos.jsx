import { useState } from 'react';
import { actualizar, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { cambiarIngles, cambiarPalabra, cambiarPregunta, diaVacio, HABITOS, habitosHechos, quedanPalabras, renovarPalabras } from '../../data/diario.js';
import { anadir } from '../../data/repaso.js';
import { AREAS_PREGUNTA, NIVEL_EVIDENCIA, TIPOS_VOCAB } from '../../content/areas.js';
import { MODOS } from '../../lib/calculo.js';
import { clave, fechaCorta } from '../../lib/util.js';
import { Anillo, T, useAviso, useNav, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

export const INFO_HABITOS = {
  vocab: { n: 'Vocabulario', i: 'palabra', c: '#4f8dff' },
  ingles: { n: 'Inglés', i: 'globo', c: '#2fd0e8' },
  calculo: { n: 'Cálculo', i: 'calculo', c: '#8f7dff' },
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
        {h === 'calculo' && <CalculoInicio fecha={fecha} d={d} />}
        {h === 'pregunta' && <Pregunta fecha={fecha} d={d} />}
      </div>
    </div>
  );
}

function BotonHecho({ hecho, onClick, texto = 'Hecho por hoy', hechoTexto = 'Completado hoy' }) {
  return (
    <button className={`hecho-btn ${hecho ? 'on' : ''}`} onClick={onClick} disabled={hecho}>
      <span className="hecho-circ"><Icono n="ok" t={18} grosor={2.4} /></span>{hecho ? hechoTexto : texto}
    </button>
  );
}

// ——— Vocabulario español ———
function Vocabulario({ fecha, d }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav(); const avisar = useAviso();
  const [girando, setGirando] = useState({});
  if (!d.vocab?.length) return <Vacio icono="palabra" titulo="Preparando tus palabras…" />;
  const quedan = quedanPalabras(cat.vocab, p);
  const girar = (idxs, f) => {
    setGirando(Object.fromEntries(idxs.map((i) => [i, true])));
    setTimeout(() => { actualizar((q) => { if (!f(q)) avisar('No quedan palabras nuevas de ese tipo. Amplía el repertorio en Ajustes.', 'mal'); }); setGirando({}); }, 220);
  };
  const fav = (palabra) => actualizar((q) => { const l = q.favoritos.vocab; const i = l.indexOf(palabra); i >= 0 ? l.splice(i, 1) : l.push(palabra); });
  const hecho = () => actualizar((q) => { const dd = q.dias[fecha]; dd.hecho.vocab = true; dd.vocab.forEach((w) => anadir(q, 'vocab', w, fecha)); });
  return (
    <>
      <div className="entre" style={{ marginBottom: 12 }}>
        <p className="peq mut">Cinco palabras nuevas para hablar con más precisión.</p>
        <div className="fila">
          <button className="icono-btn" aria-label="Historial" onClick={() => nav.abrir('historialVocab')}><Icono n="libro" t={19} /></button>
          <button className="icono-btn" aria-label="Renovar las cinco" onClick={() => girar([0, 1, 2, 3, 4], (q) => renovarPalabras(q, fecha, cat.vocab))}><Icono n="cambiar" t={19} /></button>
        </div>
      </div>
      <div className="pila">
        {d.vocab.map((w, i) => {
          const v = cat.vocabPor.get(w); if (!v) return null;
          const esFav = p.favoritos.vocab.includes(w);
          return (
            <article key={w} className={`palabra ${girando[i] ? 'gira' : ''}`} style={{ '--i': i }}>
              <div className="entre" style={{ alignItems: 'flex-start' }}>
                <div className="crece">
                  <span className="palabra-tipo">{TIPOS_VOCAB[v.t]}</span>
                  <h3 className="palabra-p">{v.p}</h3>
                </div>
                <div className="fila" style={{ gap: 6 }}>
                  <button className={`icono-btn ${esFav ? 'on' : ''}`} aria-label={esFav ? 'Quitar de favoritas' : 'Guardar en favoritas'} onClick={() => fav(w)}><Icono n="estrella" t={18} /></button>
                  <button className="icono-btn" aria-label="Cambiar esta palabra" onClick={() => girar([i], (q) => cambiarPalabra(q, fecha, i, cat.vocab))}><Icono n="cambiar" t={18} /></button>
                </div>
              </div>
              <p className="palabra-d"><T>{v.d}</T></p>
              <p className="palabra-e">«{v.e.replace(/^«|»$/g, '')}»</p>
            </article>
          );
        })}
      </div>
      {quedan < 60 && <p className="mini mut2 centro" style={{ marginTop: 10 }}>Quedan {quedan} palabras nuevas en el repertorio. {quedan < 30 && 'Amplíalo con IA en Ajustes.'}</p>}
      <BotonHecho hecho={d.hecho?.vocab} onClick={hecho} texto="Las he leído" hechoTexto="Leídas · irán al repaso" />
    </>
  );
}

// ——— Inglés diario ———
function Ingles({ fecha, d }) {
  const cat = useCat(); const nav = useNav(); const avisar = useAviso();
  if (!d.en) return <Vacio icono="globo" titulo="Preparando el inglés de hoy…" />;
  const w = cat.enPor.get(d.en.p), f = cat.enPor.get(d.en.f);
  const ver = (k) => actualizar((q) => { q.dias[fecha].enVer = { ...(q.dias[fecha].enVer || {}), [k]: true }; });
  const cambiar = (k) => actualizar((q) => { if (cambiarIngles(q, fecha, k, cat)) q.dias[fecha].enVer = { ...(q.dias[fecha].enVer || {}), [k]: false }; else avisar('No quedan más de ese nivel.', 'mal'); });
  const hecho = () => actualizar((q) => { q.dias[fecha].hecho.ingles = true; anadir(q, 'en', d.en.p, fecha); anadir(q, 'fr', d.en.f, fecha); });
  const Tarjeta = ({ k, x, etq, grande }) => (
    <article className={`ingles ${grande ? 'grande' : ''}`}>
      <div className="entre"><span className="palabra-tipo">{etq} · nivel {x.n}</span><button className="icono-btn" aria-label={`Cambiar ${etq}`} onClick={() => cambiar(k)}><Icono n="cambiar" t={18} /></button></div>
      <p className="ingles-en" lang="en">{x.en}</p>
      <button className={`ingles-es ${d.enVer?.[k] ? 'visto' : ''}`} onClick={() => ver(k)} aria-label="Ver traducción">
        {d.enVer?.[k] ? x.es : <span className="mut2">Piénsalo y toca para ver la traducción</span>}
      </button>
    </article>
  );
  if (!w || !f) return null;
  return (
    <>
      <div className="entre" style={{ marginBottom: 12 }}>
        <p className="peq mut">Una palabra y una frase. Dos minutos.</p>
        <button className="icono-btn" aria-label="Historial" onClick={() => nav.abrir('historialIngles')}><Icono n="libro" t={19} /></button>
      </div>
      <div className="pila">
        <Tarjeta k="p" x={w} etq="Palabra" grande />
        <Tarjeta k="f" x={f} etq="Frase" />
      </div>
      <BotonHecho hecho={d.hecho?.ingles} onClick={hecho} texto="Aprendidas" hechoTexto="Hecho · irán al repaso" />
    </>
  );
}

// ——— Cálculo mental: elegir modo ———
function CalculoInicio({ d }) {
  const { p } = useDatos(); const nav = useNav();
  const [modo, setModo] = useState(p.calculo.ultimoModo || 'rapidas');
  const ses = p.calculo.sesiones;
  const ult = (m) => ses.filter((x) => x.modo === m).at(-1);
  return (
    <>
      <p className="peq mut" style={{ marginBottom: 12 }}>Cinco minutos. La dificultad se ajusta sola según tus aciertos y tu velocidad.</p>
      <div className="pila">
        {Object.entries(MODOS).map(([k, m], i) => {
          const u = ult(k);
          return (
            <button key={k} className={`modo ${modo === k ? 'on' : ''}`} onClick={() => setModo(k)} aria-pressed={modo === k}>
              <span className="modo-n num">{['+−', '( )', '%'][i]}</span>
              <span className="crece" style={{ textAlign: 'left' }}>
                <strong style={{ display: 'block', fontFamily: 'var(--f-tit)' }}>{m.nombre}</strong>
                <span className="peq mut">{m.desc}</span>
                <span className="mini mut2" style={{ display: 'block', marginTop: 4 }}>Nivel {p.calculo.nivel[k]}{u && ` · última: ${u.aciertos}/${u.total} (${Math.round(u.precision * 100)} %)`}</span>
              </span>
            </button>
          );
        })}
      </div>
      <button className="btn ancho" style={{ marginTop: 16 }} onClick={() => nav.abrir('calculo', { modo })}><Icono n="jugar" t={18} />Empezar 5 minutos</button>
      {d.hecho?.calculo && <p className="centro peq ok-txt" style={{ marginTop: 10 }}>Entrenamiento de hoy completado. Puedes repetir si quieres.</p>}
    </>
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
