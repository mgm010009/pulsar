import { useEffect, useMemo, useRef, useState } from 'react';
import { actualizar, useDatos } from '../../data/store.js';
import { diaVacio } from '../../data/diario.js';
import { DURACION_S, MODOS, esCorrecta, generar, leerRespuesta, resumenSesion, siguienteNivel, verNumero } from '../../lib/calculo.js';
import { azar, hoy, uid } from '../../lib/util.js';
import { Anillo, Capa, useNav, useTiempo } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

const TECLAS = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '−', '0', ','];

export function SesionCalculo({ modo }) {
  const { p } = useDatos(); const nav = useNav();
  useTiempo('segCalc');
  const r = useMemo(() => azar(Date.now()), []);
  const recientes = useRef(new Set(p.calculo.recientes));
  const nivelIni = useRef(p.calculo.nivel[modo]);
  const [nivel, setNivel] = useState(nivelIni.current);
  const nueva = (n) => { const x = generar(modo, n, r, recientes.current); recientes.current.add(x.texto); return { ...x, t0: Date.now() }; };
  const [op, setOp] = useState(() => nueva(nivelIni.current));
  const [entrada, setEntrada] = useState('');
  const [hist, setHist] = useState([]);
  const [fb, setFb] = useState(null); // { ok, respuesta }
  const [inicio] = useState(Date.now());
  const [ahora, setAhora] = useState(Date.now());
  const [fin, setFin] = useState(null);
  const restante = Math.max(0, DURACION_S - Math.floor((ahora - inicio) / 1000));

  useEffect(() => { if (fin) return; const id = setInterval(() => setAhora(Date.now()), 250); return () => clearInterval(id); }, [fin]);
  useEffect(() => { if (!fin && restante === 0 && !fb) terminar(hist); }, [restante, fb]);

  function terminar(h) {
    const res = resumenSesion(h); const nivelFin = h.length ? siguienteNivel(modo, h.at(-1).nivel, h) : nivel;
    const ses = { id: uid(), fecha: hoy(), modo, duracion: Math.round((Date.now() - inicio) / 1000), ...res, nivelIni: nivelIni.current, nivelFin, tipos: contarTipos(h) };
    setFin(ses);
    if (!h.length) return;
    actualizar((q) => {
      q.calculo.sesiones.push(ses); q.calculo.ultimoModo = modo;
      q.calculo.nivel[modo] = Math.max(1, nivelFin - (res.precision < 0.6 ? 1 : 0));
      q.calculo.recientes = [...recientes.current].slice(-300);
      if (ses.duracion >= 120 || h.length >= 15) { const d = (q.dias[ses.fecha] ||= diaVacio()); d.hecho.calculo = true; }
    });
  }
  function responder() {
    if (fb || !entrada) return;
    const dada = leerRespuesta(entrada.replace('−', '-')); if (dada === null) return;
    const ok = esCorrecta(dada, op);
    const h = [...hist, { ok, ms: Date.now() - op.t0, nivel, tipo: op.tipo, texto: op.texto }];
    setHist(h); setFb({ ok, respuesta: op.respuesta });
    navigator.vibrate?.(ok ? 15 : [30, 40, 30]);
    setTimeout(() => {
      setFb(null); setEntrada('');
      if (Date.now() - inicio >= DURACION_S * 1000) return terminar(h);
      const n = siguienteNivel(modo, nivel, h); setNivel(n); setOp(nueva(n));
    }, ok ? 550 : 1700);
  }
  const tecla = (k) => { if (fb) return; if (k === '−') setEntrada((e) => (e.startsWith('−') ? e.slice(1) : `−${e}`)); else if (k === ',') setEntrada((e) => (e.includes(',') || !e.replace('−', '') ? e : `${e},`)); else setEntrada((e) => (e.length < 9 ? e + k : e)); };
  useEffect(() => {
    const f = (e) => { if (/^[0-9]$/.test(e.key)) tecla(e.key); else if (e.key === ',' || e.key === '.') tecla(','); else if (e.key === '-') tecla('−'); else if (e.key === 'Backspace') setEntrada((x) => x.slice(0, -1)); else if (e.key === 'Enter') responder(); };
    addEventListener('keydown', f); return () => removeEventListener('keydown', f);
  });

  if (fin) return <Resumen ses={fin} anteriores={p.calculo.sesiones.filter((s) => s.modo === modo && s.id !== fin.id)} />;
  const mm = Math.floor(restante / 60), ss = String(restante % 60).padStart(2, '0');
  return (
    <Capa titulo={MODOS[modo].nombre} derecha={<button className="btn-sec" onClick={() => terminar(hist)}>Terminar</button>}>
      <div className="calc">
        <div className="entre">
          <Anillo valor={restante} total={DURACION_S} t={58} grosor={4} color="#8f7dff"><span className="num" style={{ fontSize: 14, fontWeight: 700 }}>{mm}:{ss}</span></Anillo>
          <div className="calc-marcador">
            <span><b className="num ok-txt">{hist.filter((h) => h.ok).length}</b> aciertos</span>
            <span><b className="num mal-txt">{hist.filter((h) => !h.ok).length}</b> fallos</span>
            <span className="nivel-pill">Nivel <b className="num">{nivel}</b></span>
          </div>
        </div>
        <div className={`calc-op ${fb ? (fb.ok ? 'ok' : 'mal') : ''}`} key={op.texto}>
          <p className={`calc-expr num ${op.texto.length > 34 ? 'larga' : op.texto.length > 18 ? 'media' : ''}`}>{op.texto}</p>
          <div className="calc-resp num">{entrada || <span className="cursor" />}{op.unidad && entrada && <small> {op.unidad}</small>}</div>
          <div className="calc-fb">
            {fb?.ok && <span className="ok-txt"><Icono n="ok" t={18} grosor={2.4} /> Correcto</span>}
            {fb && !fb.ok && <span className="mal-txt">Era <b className="num">{verNumero(fb.respuesta)}</b>{op.pista && <span className="mut peq" style={{ display: 'block', marginTop: 4 }}>{op.pista}</span>}</span>}
          </div>
        </div>
        <div className="teclado">
          {TECLAS.map((k) => <button key={k} className="tecla num" onClick={() => tecla(k)}>{k}</button>)}
          <button className="tecla borrar" onClick={() => setEntrada((e) => e.slice(0, -1))} aria-label="Borrar"><Icono n="atras" t={22} /></button>
          <button className="tecla enviar" onClick={responder} disabled={!entrada || Boolean(fb)}>Comprobar</button>
        </div>
      </div>
    </Capa>
  );
}
const contarTipos = (h) => { const o = {}; for (const x of h) { (o[x.tipo] ||= { t: 0, ok: 0 }).t++; if (x.ok) o[x.tipo].ok++; } return o; };
const NOMBRE_TIPO = { suma: 'Sumas', resta: 'Restas', multiplicacion: 'Multiplicaciones', division: 'Divisiones', combinada: 'Combinadas', porcentaje: 'Porcentajes', fraccion: 'Fracciones', fracciones: 'Suma de fracciones', truco: 'Cálculo rápido', serie: 'Series', descuento: 'Descuentos', proporcion: 'Proporciones', cuadrado: 'Cuadrados', media: 'Medias', 'varios-pasos': 'Varios pasos', aumento: 'Aumentos', velocidad: 'Velocidad', cambio: 'Cambio', 'porcentaje-inverso': 'Porcentaje inverso', raiz: 'Raíces', reparto: 'Repartos', 'porcentaje-doble': 'Porcentajes encadenados', trabajo: 'Trabajo conjunto', interes: 'Interés compuesto', mitades: 'Mitades' };

function Resumen({ ses, anteriores }) {
  const nav = useNav();
  const prev = anteriores.slice(-5);
  const mediaPrev = prev.length ? prev.reduce((a, s) => a + s.precision, 0) / prev.length : null;
  const msPrev = prev.length ? prev.reduce((a, s) => a + s.msMedio, 0) / prev.length : null;
  const serie = [...anteriores.slice(-9), ses];
  return (
    <Capa titulo="Resultado" alVolver={nav.atras}>
      {!ses.total ? <div className="panel centro"><p className="mut">No has respondido ninguna operación, así que no se ha guardado la sesión.</p></div> : (
        <div className="pila entrada">
          <div className="hero" style={{ '--acento': '#7d6bff', '--acento2': '#b3a6ff' }}>
            <p className="sup mini" style={{ letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--acento2)' }}>{MODOS[ses.modo].nombre}</p>
            <div className="entre" style={{ marginTop: 8 }}>
              <div><div className="num" style={{ fontSize: 44, fontWeight: 700, lineHeight: 1 }}>{Math.round(ses.precision * 100)} %</div><p className="peq mut">de precisión · {ses.aciertos} de {ses.total}</p></div>
              <div style={{ textAlign: 'right' }}><div className="num" style={{ fontSize: 26, fontWeight: 700 }}>{(ses.msMedio / 1000).toFixed(1).replace('.', ',')} s</div><p className="peq mut">por operación</p></div>
            </div>
            <p className="peq" style={{ marginTop: 12 }}>Nivel {ses.nivelIni} → <b>{ses.nivelFin}</b>{ses.nivelFin > ses.nivelIni ? ' · has subido' : ses.nivelFin < ses.nivelIni ? ' · la próxima empieza un poco más fácil' : ''}</p>
          </div>
          {mediaPrev !== null && (
            <div className="panel">
              <p className="peq mut">Frente a tus últimas {prev.length} sesiones de este modo</p>
              <div className="entre" style={{ marginTop: 8 }}>
                <Comp nombre="Precisión" v={`${Math.round(ses.precision * 100)} %`} d={ses.precision - mediaPrev} mejor={ses.precision >= mediaPrev} txt={`${Math.round(mediaPrev * 100)} %`} />
                <Comp nombre="Velocidad" v={`${(ses.msMedio / 1000).toFixed(1).replace('.', ',')} s`} mejor={ses.msMedio <= msPrev} txt={`${(msPrev / 1000).toFixed(1).replace('.', ',')} s`} />
              </div>
            </div>
          )}
          {serie.length > 1 && <div className="panel"><p className="peq mut" style={{ marginBottom: 8 }}>Precisión en tus últimas sesiones</p><Mini serie={serie.map((s) => s.precision)} /></div>}
          <div className="panel">
            <p className="peq mut" style={{ marginBottom: 8 }}>Por tipo</p>
            {Object.entries(ses.tipos).map(([k, v]) => <div key={k} className="entre peq" style={{ padding: '5px 0' }}><span>{NOMBRE_TIPO[k] || k}</span><span className="num">{v.ok}/{v.t}</span></div>)}
          </div>
        </div>
      )}
      <button className="btn ancho" style={{ marginTop: 16 }} onClick={nav.atras}>Volver</button>
    </Capa>
  );
}
const Comp = ({ nombre, v, mejor, txt }) => <div><p className="mini mut2">{nombre}</p><p className="num" style={{ fontWeight: 700, fontSize: 18 }}>{v} <span className={mejor ? 'ok-txt' : 'ambar-txt'} style={{ fontSize: 13 }}>{mejor ? '▲' : '▼'}</span></p><p className="mini mut2">antes {txt}</p></div>;

// Línea pequeña de 0 a 1.
export function Mini({ serie, color = '#8f7dff', alto = 54 }) {
  const w = 300; const paso = serie.length > 1 ? w / (serie.length - 1) : w;
  const pts = serie.map((v, i) => [i * paso, alto - 6 - v * (alto - 12)]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${alto}`} width="100%" height={alto} preserveAspectRatio="none" style={{ overflow: 'visible' }}>
      <defs><linearGradient id={`g${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".35" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <path d={`${d} L${w},${alto} L0,${alto} Z`} fill={`url(#g${color.slice(1)})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={i === pts.length - 1 ? 4 : 2.5} fill={i === pts.length - 1 ? '#fff' : color} vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
}
