import { useEffect, useMemo, useRef, useState } from 'react';
import { actualizar, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { diaVacio } from '../../data/diario.js';
import { CATS_MENTE, MODOS, NIVELES, NIVEL_MAX, SUPERADO, duracionEstimada, ejemplo, esCorrecta, generar, generarMente, leerRespuesta, limiteS, verNumero } from '../../lib/calculo.js';
import { azar, hoy, uid } from '../../lib/util.js';
import { Capa, T, useNav, useTiempo } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

const TECLAS = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '−', '0', ','];
const COLOR = { rapidas: '#4f8dff', combinadas: '#8f7dff', desafio: '#2fd0e8', mente: '#ffb547' };
const superados = (p, modo) => Object.entries(p.calculo.niveles?.[modo] || {}).filter(([, x]) => x.mejor >= SUPERADO).map(([n]) => Number(n));

// ——— Elegir modo y nivel (dentro de Hábitos) ———
export function Entreno({ d }) {
  const { p } = useDatos(); const nav = useNav(); const cat = useCat();
  const [modo, setModo] = useState(p.calculo.ultimoModo && MODOS[p.calculo.ultimoModo] ? p.calculo.ultimoModo : 'rapidas');
  const [nivel, setNivel] = useState(p.calculo.nivel[modo] || 1);
  const sup = superados(p, modo); const reg = p.calculo.niveles?.[modo] || {};
  const elegirModo = (m) => { setModo(m); setNivel(p.calculo.nivel[m] || 1); };
  const sinPreguntas = modo === 'mente' && !cat.mente.length;
  const c = COLOR[modo];
  return (
    <>
      <div className="modos">
        {Object.entries(MODOS).map(([k, m]) => { const s = superados(p, k); return (
          <button key={k} className={`modo2 ${modo === k ? 'on' : ''}`} style={{ '--c': COLOR[k] }} onClick={() => elegirModo(k)} aria-pressed={modo === k}>
            <span className="modo2-s num">{m.simbolo}</span>
            <strong>{m.nombre}</strong>
            <span className="mini mut2">{s.length ? `Nivel ${Math.max(...s)} superado` : 'Sin empezar'}</span>
          </button>
        ); })}
      </div>
      <p className="peq mut" style={{ margin: '12px 2px 0' }}>{MODOS[modo].desc}</p>

      <div className="niveles-panel" style={{ '--c': c }}>
        <div className="entre"><span className="b-etq" style={{ margin: 0 }}>Elige nivel</span><span className="mini mut2">{sup.length}/{NIVEL_MAX} superados</span></div>
        <div className="niveles">
          {Array.from({ length: NIVEL_MAX }, (_, i) => i + 1).map((n) => { const r = reg[n]; const ok = r?.mejor >= SUPERADO; return (
            <button key={n} className={`nivel ${nivel === n ? 'on' : ''} ${ok ? 'ok' : ''}`} onClick={() => setNivel(n)} aria-pressed={nivel === n} aria-label={`Nivel ${n}, ${NIVELES[n]}${ok ? ', superado' : ''}`}>
              <span className="num">{n}</span>{ok ? <Icono n="ok" t={11} grosor={3} /> : r ? <i style={{ width: `${Math.round(r.mejor * 100)}%` }} /> : null}
            </button>
          ); })}
        </div>
        <div className="nivel-info">
          <div><p className="nivel-nombre">{NIVELES[nivel]}</p>
            <p className="mini mut">{MODOS[modo].preguntas} preguntas · unos {Math.max(1, Math.round(duracionEstimada(modo, nivel) / 60))} min · {modo === 'mente' ? `de ${limiteS('mente', nivel, { q: 'x'.repeat(90), op: ['x'.repeat(30), 'x'.repeat(30), 'x'.repeat(30)], n: Math.ceil(nivel / 2) })} a ${limiteS('mente', nivel, { q: 'x'.repeat(220), op: ['x'.repeat(80), 'x'.repeat(80), 'x'.repeat(80), 'x'.repeat(80)], n: Math.ceil(nivel / 2) })}` : limiteS(modo, nivel, { texto: ejemplo(modo, nivel) })} s por pregunta</p></div>
          <p className="mini mut2" style={{ textAlign: 'right' }}>{reg[nivel] ? `Tu mejor: ${Math.round(reg[nivel].mejor * 100)} %` : 'Aún no lo has intentado'}<br />Se supera con un {Math.round(SUPERADO * 100)} %</p>
        </div>
        {modo !== 'mente' && <div className="nivel-ej"><span className="mini mut2">Ejemplo</span><span className="num">{ejemplo(modo, nivel)}</span></div>}
      </div>
      <button className="btn ancho" style={{ marginTop: 14, '--acento': c }} disabled={sinPreguntas} onClick={() => nav.abrir('calculo', { modo, nivel })}><Icono n="jugar" t={18} />Empezar nivel {nivel}</button>
      {sinPreguntas && <p className="peq mut centro" style={{ marginTop: 8 }}>Aún no hay preguntas de este modo.</p>}
      {d.hecho?.calculo && <p className="centro peq ok-txt" style={{ marginTop: 10 }}>Entrenamiento de hoy hecho. Puedes seguir si te apetece.</p>}
    </>
  );
}

// ——— Sesión: cada pregunta con su propio tiempo ———
export function SesionCalculo({ modo, nivel }) {
  const { p } = useDatos(); const nav = useNav(); const cat = useCat();
  useTiempo('segCalc');
  const r = useMemo(() => azar(Date.now()), []);
  const total = MODOS[modo].preguntas;
  const recientes = useRef(new Set(p.calculo.recientes)); const cats = useRef([]);
  const nueva = () => {
    const x = modo === 'mente' ? generarMente(cat.mente, nivel, r, recientes.current, cats.current) : generar(modo, nivel, r, recientes.current);
    recientes.current.add(x.texto); cats.current.push(x.tipo);
    return { ...x, limite: limiteS(modo, nivel, x), t0: Date.now() };
  };
  const [op, setOp] = useState(nueva);
  const [entrada, setEntrada] = useState('');
  const [hist, setHist] = useState([]);
  const [fb, setFb] = useState(null);
  const [ahora, setAhora] = useState(Date.now());
  const [fin, setFin] = useState(null);
  const restante = Math.max(0, op.limite * 1000 - (ahora - op.t0));

  useEffect(() => { if (fin || fb) return; const id = setInterval(() => setAhora(Date.now()), 100); return () => clearInterval(id); }, [fin, fb, op]);
  useEffect(() => { if (!fin && !fb && restante === 0) responder(null); }, [restante]);

  function terminar(h) {
    const ok = h.filter((x) => x.ok).length; const precision = ok / h.length;
    const ses = { id: uid(), fecha: hoy(), modo, nivel, total: h.length, aciertos: ok, fallos: h.length - ok, precision, msMedio: Math.round(h.reduce((a, x) => a + x.ms, 0) / h.length), agotadas: h.filter((x) => x.agotada).length, nivelIni: nivel, nivelFin: nivel, tipos: contarTipos(h) };
    const previo = p.calculo.niveles?.[modo]?.[nivel];
    setFin({ ...ses, previo });
    actualizar((q) => {
      q.calculo.sesiones.push(ses); q.calculo.ultimoModo = modo; q.calculo.nivel[modo] = nivel;
      const n = ((q.calculo.niveles ||= {})[modo] ||= {}); const x = n[nivel] || { mejor: 0, veces: 0 };
      n[nivel] = { mejor: Math.max(x.mejor, precision), veces: x.veces + 1, ult: hoy() };
      q.calculo.recientes = [...recientes.current].slice(-400);
      (q.dias[ses.fecha] ||= diaVacio()).hecho.calculo = true;
    });
  }
  function responder(valor) {
    if (fb) return;
    const agotada = valor === null;
    let ok = false;
    if (!agotada) ok = modo === 'mente' ? valor === op.ok : esCorrecta(leerRespuesta(String(valor).replace('−', '-')), op);
    const h = [...hist, { ok, ms: Math.min(Date.now() - op.t0, op.limite * 1000), tipo: op.tipo, agotada }];
    setHist(h); setFb({ ok, agotada, elegida: valor });
    navigator.vibrate?.(ok ? 15 : [30, 40, 30]);
    if (modo !== 'mente') setTimeout(() => siguiente(h), ok ? 550 : 1900);
  }
  function siguiente(h = hist) {
    if (h.length >= total) return terminar(h);
    setFb(null); setEntrada(''); setOp(nueva()); setAhora(Date.now());
  }
  const tecla = (k) => { if (fb) return; if (k === '−') setEntrada((e) => (e.startsWith('−') ? e.slice(1) : `−${e}`)); else if (k === ',') setEntrada((e) => (e.includes(',') || !e.replace('−', '') ? e : `${e},`)); else setEntrada((e) => (e.length < 9 ? e + k : e)); };
  const enviar = () => { if (entrada && leerRespuesta(entrada.replace('−', '-')) !== null) responder(entrada); };
  useEffect(() => {
    if (modo === 'mente') return;
    const f = (e) => { if (/^[0-9]$/.test(e.key)) tecla(e.key); else if (e.key === ',' || e.key === '.') tecla(','); else if (e.key === '-') tecla('−'); else if (e.key === 'Backspace') setEntrada((x) => x.slice(0, -1)); else if (e.key === 'Enter') enviar(); };
    addEventListener('keydown', f); return () => removeEventListener('keydown', f);
  });

  if (fin) return <Resumen ses={fin} />;
  const c = COLOR[modo];
  const frac = restante / (op.limite * 1000);
  return (
    <Capa titulo={`${MODOS[modo].corto} · nivel ${nivel}`} derecha={<button className="btn-sec" onClick={() => (!hist.length || confirm('Si sales ahora, esta sesión no se guarda. ¿Salir?')) && nav.atras()}>Salir</button>}>
      <div className="calc" style={{ '--c': c }}>
        <div className="sesion-puntos">{Array.from({ length: total }, (_, i) => <i key={i} className={i < hist.length ? (hist[i].ok ? 'ok' : 'mal') : i === hist.length ? 'actual' : ''} />)}</div>
        <div className={`reloj ${frac < 0.25 && !fb ? 'urge' : ''}`}><i style={{ width: `${(fb ? 0 : frac) * 100}%` }} /><span className="num">{fb ? '' : `${Math.ceil(restante / 1000)} s`}</span></div>
        {modo === 'mente' ? (
          <div className="mente-q" key={op.id}>
            <span className="chip" style={{ color: c, borderColor: `${c}55` }}>{CATS_MENTE[op.tipo] || op.tipo}</span>
            <p className="mente-texto"><T>{op.q}</T></p>
            <div className="opciones">{op.op.map((o, i) => { const ver = Boolean(fb); const esOk = i === op.ok; return (
              <button key={i} className={`opcion ${ver ? 'vista' : ''} ${fb?.elegida === i ? 'elegida' : ''}`} style={{ '--c': ver && (esOk || fb.elegida === i) ? (esOk ? '#3fe0b0' : '#ff6b7d') : 'transparent' }} onClick={() => responder(i)}>
                <span><T>{o}</T>{ver && esOk && <Icono n="ok" t={18} grosor={2.4} style={{ color: '#3fe0b0', flex: 'none' }} />}</span>
              </button>
            ); })}</div>
            {fb && <div className="b-coment" style={{ marginTop: 12 }}><Icono n={fb.ok ? 'ok' : 'chispa'} t={17} /><p className="peq"><b>{fb.agotada ? 'Se acabó el tiempo. ' : fb.ok ? 'Correcto. ' : 'No. '}</b><T>{op.exp}</T></p></div>}
            {fb && <button className="btn ancho" style={{ marginTop: 14, '--acento': c }} onClick={() => siguiente()}>{hist.length >= total ? 'Ver resultado' : 'Siguiente'}<Icono n="flecha" t={18} /></button>}
          </div>
        ) : (
          <>
            <div className={`calc-op ${fb ? (fb.ok ? 'ok' : 'mal') : ''}`} key={op.texto}>
              <p className={`calc-expr num ${op.texto.length > 34 ? 'larga' : op.texto.length > 18 ? 'media' : ''}`}>{op.texto}</p>
              <div className="calc-resp num">{entrada || <span className="cursor" />}{op.unidad && entrada && <small> {op.unidad}</small>}</div>
              <div className="calc-fb">
                {fb?.ok && <span className="ok-txt"><Icono n="ok" t={18} grosor={2.4} /> Correcto</span>}
                {fb && !fb.ok && <span className="mal-txt">{fb.agotada ? 'Tiempo · ' : ''}Era <b className="num">{verNumero(op.respuesta)}</b>{op.pista && <span className="mut peq" style={{ display: 'block', marginTop: 4 }}>{op.pista}</span>}</span>}
              </div>
            </div>
            <div className="teclado">
              {TECLAS.map((k) => <button key={k} className="tecla num" onClick={() => tecla(k)}>{k}</button>)}
              <button className="tecla borrar" onClick={() => setEntrada((e) => e.slice(0, -1))} aria-label="Borrar"><Icono n="borrar" t={20} /></button>
              <button className="tecla enviar" onClick={enviar} disabled={!entrada || Boolean(fb)}>Comprobar</button>
            </div>
          </>
        )}
      </div>
    </Capa>
  );
}
const contarTipos = (h) => { const o = {}; for (const x of h) { (o[x.tipo] ||= { t: 0, ok: 0 }).t++; if (x.ok) o[x.tipo].ok++; } return o; };
const NOMBRE_TIPO = { ...CATS_MENTE, suma: 'Sumas', resta: 'Restas', multiplicacion: 'Multiplicaciones', division: 'Divisiones', combinada: 'Combinadas', porcentaje: 'Porcentajes', fraccion: 'Fracciones', fracciones: 'Suma de fracciones', truco: 'Cálculo rápido', serie: 'Series', descuento: 'Descuentos', proporcion: 'Proporciones', cuadrado: 'Cuadrados', media: 'Medias', 'varios-pasos': 'Varios pasos', aumento: 'Aumentos', velocidad: 'Velocidad', cambio: 'Cambio', 'porcentaje-inverso': 'Porcentaje inverso', raiz: 'Raíces', reparto: 'Repartos', 'porcentaje-doble': 'Porcentajes encadenados', trabajo: 'Trabajo conjunto', interes: 'Interés compuesto', mitades: 'Mitades' };

function Resumen({ ses }) {
  const nav = useNav(); const c = COLOR[ses.modo];
  const ok = ses.precision >= SUPERADO;
  const mejora = ses.previo && ses.precision > ses.previo.mejor;
  const otro = (n) => { nav.atras(); setTimeout(() => nav.abrir('calculo', { modo: ses.modo, nivel: n }), 60); };
  return (
    <Capa titulo="Resultado" alVolver={nav.atras}>
      <div className="pila entrada">
        <div className="hero resultado" style={{ '--acento': c, '--acento2': c }}>
          <p className="mini" style={{ letterSpacing: '.14em', textTransform: 'uppercase', color: c, fontWeight: 700 }}>{MODOS[ses.modo].nombre} · nivel {ses.nivel} · {NIVELES[ses.nivel]}</p>
          <div className="entre" style={{ marginTop: 10 }}>
            <div><div className="num" style={{ fontSize: 46, fontWeight: 700, lineHeight: 1 }}>{ses.aciertos}<span style={{ fontSize: 22, color: 'var(--texto2)' }}>/{ses.total}</span></div><p className="peq mut">aciertos · {Math.round(ses.precision * 100)} %</p></div>
            <div style={{ textAlign: 'right' }}><div className="num" style={{ fontSize: 24, fontWeight: 700 }}>{(ses.msMedio / 1000).toFixed(1).replace('.', ',')} s</div><p className="peq mut">por pregunta</p></div>
          </div>
          <div className={`veredicto ${ok ? 'ok' : ''}`}><Icono n={ok ? 'ok' : 'diana'} t={18} grosor={2.4} />{ok ? `Nivel ${ses.nivel} superado` : `Te faltan ${Math.ceil(SUPERADO * ses.total) - ses.aciertos} aciertos para superarlo`}</div>
          {ses.previo && <p className="mini mut" style={{ marginTop: 8 }}>{mejora ? `Mejoras tu marca en este nivel (antes ${Math.round(ses.previo.mejor * 100)} %).` : `Tu mejor marca en este nivel sigue en ${Math.round(ses.previo.mejor * 100)} %.`}</p>}
          {ses.agotadas > 0 && <p className="mini mut" style={{ marginTop: 4 }}>{ses.agotadas} {ses.agotadas === 1 ? 'pregunta se quedó' : 'preguntas se quedaron'} sin responder a tiempo.</p>}
        </div>
        <div className="panel">
          <p className="b-etq">Por tipo</p>
          {Object.entries(ses.tipos).map(([k, v]) => <div key={k} className="entre peq" style={{ padding: '5px 0' }}><span>{NOMBRE_TIPO[k] || k}</span><span className="fila" style={{ gap: 8 }}><span className="tipo-barra"><i style={{ width: `${(v.ok / v.t) * 100}%`, background: c }} /></span><span className="num">{v.ok}/{v.t}</span></span></div>)}
        </div>
        <div className="fila">
          <button className="btn-sec crece" onClick={() => otro(ses.nivel)}><Icono n="cambiar" t={17} />Repetir</button>
          {ok && ses.nivel < NIVEL_MAX ? <button className="btn crece" style={{ '--acento': c }} onClick={() => otro(ses.nivel + 1)}>Nivel {ses.nivel + 1}<Icono n="flecha" t={17} /></button>
            : <button className="btn crece" style={{ '--acento': c }} onClick={nav.atras}>Terminar</button>}
        </div>
      </div>
    </Capa>
  );
}

// Línea pequeña de 0 a 1.
export function Mini({ serie, color = '#8f7dff', alto = 54 }) {
  const w = 300; const paso = serie.length > 1 ? w / (serie.length - 1) : w;
  const pts = serie.map((v, i) => [serie.length > 1 ? i * paso : w / 2, alto - 6 - v * (alto - 12)]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const id = `g${color.slice(1)}${alto}`;
  return (
    <svg viewBox={`0 0 ${w} ${alto}`} width="100%" height={alto} preserveAspectRatio="none" style={{ overflow: 'visible' }}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".35" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      {serie.length > 1 && <path d={`${d} L${w},${alto} L0,${alto} Z`} fill={`url(#${id})`} />}
      <path d={d} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}
