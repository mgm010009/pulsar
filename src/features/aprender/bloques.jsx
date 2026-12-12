// Cada tipo de bloque de lección tiene su propia presentación. Los interactivos guardan la respuesta con `responder`.
import { useMemo, useState } from 'react';
import { barajar, azar } from '../../lib/util.js';
import { T } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

export const INTERACTIVOS = new Set(['elige', 'clasifica', 'ordena', 'verdad', 'consolida']);
const EVID = { ciencia: ['Lo que dice la ciencia', '#3fe0b0'], debate: ['Evidencia discutida', '#ffb547'], filosofia: ['Principio filosófico', '#b3a6ff'] };

export function Bloque({ b, resp, responder, idx, favConcepto, esFavConcepto, color }) {
  const C = COMP[b.t];
  return C ? <C b={b} resp={resp} responder={responder} idx={idx} favConcepto={favConcepto} esFavConcepto={esFavConcepto} color={color} /> : null;
}

const Etq = ({ children, color }) => <p className="b-etq" style={color ? { color } : undefined}>{children}</p>;
const Parr = ({ p }) => p.map((x, i) => <p key={i}><T>{x}</T></p>);

const COMP = {
  texto: ({ b }) => <section className="b-texto">{b.titulo && <h3>{b.titulo}</h3>}<Parr p={b.p} /></section>,
  profundiza: Profundiza,
  ejemplo: ({ b }) => (
    <section className="b-ejemplo">
      <Etq>Ejemplo cotidiano</Etq>{b.titulo && <h3>{b.titulo}</h3>}
      <p className="b-escena"><T>{b.escena}</T></p>
      {b.dialogo?.length > 0 && <div className="dialogo">{b.dialogo.map((x, i) => { const yo = /^(t[uú]|yo)$/i.test(x.quien); return <div key={i} className={`burb ${yo ? 'yo' : ''}`} style={{ animationDelay: `${i * 0.12}s` }}><span className="burb-q">{yo ? 'Tú' : x.quien}</span><T>{x.dice}</T></div>; })}</div>}
      <div className="b-coment"><Icono n="ojo" t={17} /><p><T>{b.comentario}</T></p></div>
    </section>
  ),
  evidencia: ({ b }) => { const [t, c] = EVID[b.tipo] || EVID.debate; return <section className="b-evid" style={{ '--c': c }}><span className="b-evid-t"><span className="punto" style={{ background: c, boxShadow: `0 0 8px ${c}` }} />{t}</span><p><T>{b.texto}</T></p></section>; },
  reflexion: ({ b }) => <section className="b-refl"><p className="b-refl-f"><T>{b.frase}</T></p><p className="peq mut"><T>{b.texto}</T></p></section>,
  pasos: ({ b }) => (
    <section className="b-vis"><Etq>Paso a paso</Etq>{b.titulo && <h3>{b.titulo}</h3>}
      <ol className="pasos">{b.items.map((x, i) => <li key={i} style={{ animationDelay: `${i * 0.1}s` }}><span className="pasos-n num">{i + 1}</span><div><strong>{x.titulo}</strong><p className="peq mut"><T>{x.texto}</T></p></div></li>)}</ol>
    </section>
  ),
  linea: ({ b }) => (
    <section className="b-vis"><Etq>Secuencia</Etq>{b.titulo && <h3>{b.titulo}</h3>}
      <div className="linea">{b.items.map((x, i) => <div key={i} className="linea-i" style={{ animationDelay: `${i * 0.12}s` }}><span className="linea-m num">{x.marca}</span><div><strong>{x.titulo}</strong><p className="peq mut"><T>{x.texto}</T></p></div></div>)}</div>
    </section>
  ),
  ciclo: Ciclo, escala: Escala, conceptos: Conceptos,
  comparar: ({ b }) => (
    <section className="b-vis"><Etq>Comparación</Etq>{b.titulo && <h3>{b.titulo}</h3>}
      <div className="comparar">{[b.a, b.b].map((x, i) => <div key={i} className={`comp-col ${i ? 'b' : 'a'}`}><strong>{x.titulo}</strong><ul>{x.puntos.map((y, j) => <li key={j}><T>{y}</T></li>)}</ul></div>)}</div>
    </section>
  ),
  elige: Elige, clasifica: Clasifica, ordena: Ordena, verdad: Verdad, consolida: Consolida,
  reto: ({ b }) => <section className="b-reto"><div className="fila"><span className="reto-ic"><Icono n="diana" t={22} /></span><div><Etq color="#ffb547">Reto práctico</Etq><h3>{b.titulo}</h3></div></div><p><T>{b.texto}</T></p></section>,
  resumen: ({ b }) => <section className="b-resumen"><Etq>Lo que te llevas</Etq><ul>{b.puntos.map((x, i) => <li key={i}><Icono n="ok" t={16} grosor={2.4} /><span><T>{x}</T></span></li>)}</ul></section>,
};

function Profundiza({ b }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <section className="b-prof"><Etq>Profundiza · opcional</Etq>{b.titulo && <h3>{b.titulo}</h3>}
      <Parr p={abierto ? b.p : b.p.slice(0, 1)} />
      {b.p.length > 1 && !abierto && <button className="enlace" style={{ marginTop: 10 }} onClick={() => setAbierto(true)}>Leer más ({b.p.length - 1} {b.p.length === 2 ? 'párrafo' : 'párrafos'})</button>}
    </section>
  );
}

function Ciclo({ b, color }) {
  const [sel, setSel] = useState(0); const n = b.items.length; const R = 92;
  const pos = b.items.map((_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [130 + R * Math.cos(a), 120 + R * Math.sin(a)]; });
  return (
    <section className="b-vis"><Etq>Ciclo · toca cada fase</Etq>{b.titulo && <h3>{b.titulo}</h3>}
      <svg viewBox="0 0 260 240" className="ciclo-svg" role="img" aria-label={b.titulo}>
        <circle cx="130" cy="120" r={R} fill="none" stroke={color} strokeOpacity=".25" strokeWidth="2" strokeDasharray="4 6" />
        <circle r="4" fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }}><animateMotion dur="6s" repeatCount="indefinite" path={`M130,${120 - R} a${R},${R} 0 1,1 -0.1,0`} /></circle>
        {pos.map(([x, y], i) => (
          <g key={i} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
            <circle cx={x} cy={y} r={sel === i ? 30 : 26} fill={sel === i ? color : '#0f1a35'} fillOpacity={sel === i ? 0.3 : 1} stroke={color} strokeWidth="1.5" style={{ transition: 'r .3s' }} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#e9effc" fontFamily="Onest Variable">{b.items[i].titulo.length > 13 ? `${b.items[i].titulo.slice(0, 12)}…` : b.items[i].titulo}</text>
          </g>
        ))}
      </svg>
      <div className="ciclo-det" key={sel}><strong>{sel + 1}. {b.items[sel].titulo}</strong><p className="peq mut"><T>{b.items[sel].texto}</T></p></div>
    </section>
  );
}

function Escala({ b, color }) {
  const [sel, setSel] = useState(0);
  return (
    <section className="b-vis"><Etq>Espectro · toca cada punto</Etq>{b.titulo && <h3>{b.titulo}</h3>}
      <div className="escala"><div className="escala-barra" style={{ background: `linear-gradient(90deg, #4f8dff, ${color}, #ffb547)` }} />
        {b.items.map((x, i) => <button key={i} className={`escala-p ${sel === i ? 'on' : ''}`} style={{ left: `${Math.min(96, Math.max(4, x.pos))}%` }} onClick={() => setSel(i)} aria-label={x.titulo} />)}
      </div>
      <div className="entre mini mut2" style={{ marginTop: 6 }}><span>{b.izq}</span><span>{b.der}</span></div>
      <div className="ciclo-det" key={sel}><strong>{b.items[sel].titulo}</strong>{b.items[sel].texto && <p className="peq mut"><T>{b.items[sel].texto}</T></p>}</div>
    </section>
  );
}

function Conceptos({ b, idx, favConcepto, esFavConcepto }) {
  const [vuelta, setVuelta] = useState({});
  return (
    <section className="b-vis"><Etq>Conceptos clave · toca para ver la definición</Etq>
      <div className="conceptos">{b.items.map((x, i) => (
        <div key={i} className={`concepto ${vuelta[i] ? 'vuelta' : ''}`} onClick={() => setVuelta({ ...vuelta, [i]: !vuelta[i] })} role="button" tabIndex={0}>
          <div className="concepto-in">
            <div className="cara frente"><strong>{x.termino}</strong></div>
            <div className="cara dorso"><p className="peq"><T>{x.definicion}</T></p></div>
          </div>
          {favConcepto && <button className={`concepto-fav ${esFavConcepto?.(`${idx}#${i}`) ? 'on' : ''}`} aria-label="Guardar concepto" onClick={(e) => { e.stopPropagation(); favConcepto(`${idx}#${i}`); }}><Icono n="estrella" t={15} /></button>}
        </div>
      ))}</div>
      <p className="mini mut2" style={{ marginTop: 8 }}>Se guardan en tu biblioteca y entran en el repaso.</p>
    </section>
  );
}

const VALOR = { buena: ['Buena opción', '#3fe0b0'], aceptable: ['Razonable, con matices', '#ffb547'], mala: ['Poco recomendable', '#ff6b7d'] };
function Elige({ b, resp, responder }) {
  return (
    <section className="b-inter"><Etq>Decide</Etq><h3><T>{b.enunciado}</T></h3>
      <div className="opciones">{b.opciones.map((o, i) => { const elegida = resp === i; const ver = resp !== undefined; const [t, c] = VALOR[o.valor]; return (
        <button key={i} className={`opcion ${elegida ? 'elegida' : ''} ${ver ? 'vista' : ''}`} style={{ '--c': c }} onClick={() => resp === undefined && responder(i)} disabled={ver && !elegida && false}>
          <span><T>{o.texto}</T></span>
          {ver && <span className="opcion-fb"><b style={{ color: c }}>{t}{elegida ? ' · tu elección' : ''}</b><span className="peq mut"><T>{o.porque}</T></span></span>}
        </button>
      ); })}</div>
    </section>
  );
}

function Clasifica({ b, resp = {}, responder }) {
  const [local, setLocal] = useState(resp);
  const hecho = Object.keys(resp).length === b.items.length;
  const elegir = (i, g) => { if (hecho) return; const n = { ...local, [i]: g }; setLocal(n); if (Object.keys(n).length === b.items.length) responder(n); };
  const ok = b.items.filter((x, i) => resp[i] === x.grupo).length;
  return (
    <section className="b-inter"><Etq>Clasifica</Etq><h3><T>{b.enunciado}</T></h3>
      <div className="pila" style={{ marginTop: 10 }}>{b.items.map((x, i) => { const g = local[i]; const bien = hecho && g === x.grupo; return (
        <div key={i} className={`clasif ${hecho ? (bien ? 'bien' : 'mal') : ''}`}>
          <p className="peq"><T>{x.texto}</T></p>
          <div className="fila" style={{ gap: 6, marginTop: 8, flexWrap: 'wrap' }}>{b.grupos.map((gr, j) => <button key={j} className={`chip ${g === j ? 'on' : ''}`} onClick={() => elegir(i, j)}>{gr}</button>)}</div>
          {hecho && <p className="mini" style={{ marginTop: 6, color: bien ? 'var(--ok)' : 'var(--ambar)' }}>{bien ? 'Bien. ' : `Es «${b.grupos[x.grupo]}». `}<span className="mut"><T>{x.porque}</T></span></p>}
        </div>
      ); })}</div>
      {hecho && <p className="peq" style={{ marginTop: 10 }}><b className="num">{ok}/{b.items.length}</b> bien clasificadas.</p>}
    </section>
  );
}

function Ordena({ b, resp, responder, idx }) {
  const mezcla = useMemo(() => { const r = azar(`${b.enunciado}${idx}`); let m = barajar(b.items, r); if (m.every((x, i) => x === b.items[i])) m = [...m].reverse(); return m; }, [b, idx]);
  const [sel, setSel] = useState([]);
  const hecho = Array.isArray(resp);
  const orden = hecho ? resp : sel;
  const tocar = (x) => { if (hecho || sel.includes(x)) return; const n = [...sel, x]; setSel(n); if (n.length === b.items.length) responder(n); };
  const aciertos = hecho ? resp.filter((x, i) => x === b.items[i]).length : 0;
  return (
    <section className="b-inter"><Etq>Ordena · toca en el orden correcto</Etq><h3><T>{b.enunciado}</T></h3>
      <div className="pila" style={{ marginTop: 10 }}>
        {(hecho ? b.items : mezcla).map((x, i) => { const pos = orden.indexOf(x); const bien = hecho && resp[i] === x; return (
          <button key={x} className={`ordena-i ${pos >= 0 ? 'puesto' : ''} ${hecho ? (bien ? 'bien' : 'mal') : ''}`} onClick={() => tocar(x)}>
            <span className="ordena-n num">{hecho ? i + 1 : pos >= 0 ? pos + 1 : ''}</span><span className="peq" style={{ textAlign: 'left' }}><T>{x}</T></span>
          </button>
        ); })}
      </div>
      {!hecho && sel.length > 0 && <button className="enlace" style={{ marginTop: 8 }} onClick={() => setSel([])}>Empezar de nuevo</button>}
      {hecho && <div className="b-coment" style={{ marginTop: 10 }}><Icono n="ok" t={17} /><p className="peq">{aciertos === b.items.length ? 'Orden correcto. ' : `Orden correcto arriba (${aciertos}/${b.items.length} en su sitio). `}<T>{b.explicacion}</T></p></div>}
    </section>
  );
}

function Verdad({ b, resp: guardada = {}, responder }) {
  const [resp, setResp] = useState(guardada);
  const dar = (i, v) => { if (resp[i] !== undefined) return; setResp((x) => { const n = { ...x, [i]: v }; responder(n); return n; }); };
  return (
    <section className="b-inter"><Etq>¿Mito o realidad?</Etq><h3><T>{b.enunciado}</T></h3>
      <div className="pila" style={{ marginTop: 10 }}>{b.items.map((x, i) => { const r = resp[i]; const ver = r !== undefined; const bien = r === x.ok; return (
        <div key={i} className={`clasif ${ver ? (bien ? 'bien' : 'mal') : ''}`}>
          <p className="peq"><T>{x.texto}</T></p>
          {!ver ? <div className="fila" style={{ gap: 6, marginTop: 8 }}><button className="chip" onClick={() => dar(i, true)}>Verdad</button><button className="chip" onClick={() => dar(i, false)}>Falso</button></div>
            : <p className="mini" style={{ marginTop: 6 }}><b style={{ color: bien ? 'var(--ok)' : 'var(--ambar)' }}>{x.ok ? 'Verdad' : 'Falso'}{bien ? ' · acertaste' : ''}.</b> <span className="mut"><T>{x.porque}</T></span></p>}
        </div>
      ); })}</div>
    </section>
  );
}
export const verdadCompleta = (b, resp) => resp && Object.keys(resp).length === b.items.length;

function Consolida({ b, resp, responder }) {
  const ver = resp !== undefined;
  return (
    <section className="b-consol"><Etq color="#7ff0ff">Comprueba lo aprendido</Etq><h3><T>{b.pregunta}</T></h3>
      <div className="opciones">{b.opciones.map((o, i) => { const c = i === b.ok ? '#3fe0b0' : '#ff6b7d'; return (
        <button key={i} className={`opcion ${resp === i ? 'elegida' : ''} ${ver ? 'vista' : ''}`} style={{ '--c': ver && (i === b.ok || resp === i) ? c : 'transparent' }} onClick={() => !ver && responder(i)}>
          <span><T>{o}</T></span>{ver && i === b.ok && <Icono n="ok" t={18} grosor={2.4} style={{ color: '#3fe0b0', flex: 'none' }} />}
        </button>
      ); })}</div>
      {ver && <div className="b-coment" style={{ marginTop: 10 }}><Icono n={resp === b.ok ? 'ok' : 'chispa'} t={17} /><p className="peq"><b>{resp === b.ok ? 'Correcto. ' : 'No exactamente. '}</b><T>{b.explicacion}</T></p></div>}
    </section>
  );
}

// ¿Está respondido el bloque (para poder seguir)?
export function respondido(b, r) {
  if (!INTERACTIVOS.has(b.t)) return true;
  if (r === undefined) return false;
  if (b.t === 'verdad') return verdadCompleta(b, r);
  if (b.t === 'clasifica') return Object.keys(r).length === b.items.length;
  return true;
}
