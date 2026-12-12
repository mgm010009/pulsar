import { useMemo, useState } from 'react';
import { useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { generales, habilidadesDe, hitos, informe, nivelDe, porDimension, puntosPorDim } from '../../data/estadisticas.js';
import { diaActivo, habitosHechos } from '../../data/diario.js';
import { DIMENSIONES, ORDEN_DIM, area } from '../../content/areas.js';
import { MODOS, SUPERADO } from '../../lib/calculo.js';
import { fechaCorta, inicialDia, sumarDias, ultimosDias } from '../../lib/util.js';
import { Anillo, Capa, Hoja, useNav, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';
import { Mini } from '../habitos/Calculo.jsx';

const horas = (s) => (s < 3600 ? `${Math.round(s / 60)} min` : `${(s / 3600).toFixed(1).replace('.', ',')} h`);

const ICONO_DIM = { conocimiento: 'libro', autocontrol: 'escudo', comunicacion: 'voz', critico: 'balanza', fortaleza: 'fuego', cultura: 'globo' };

export function Evolucion({ fecha }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav();
  const g = useMemo(() => generales(p, cat), [p, cat]);
  const dims = useMemo(() => porDimension(p, cat), [p, cat]);
  const pts = useMemo(() => puntosPorDim(p, cat), [p, cat]);
  const semana = useMemo(() => puntosPorDim(p, cat, sumarDias(fecha, -6)), [p, cat, fecha]);
  const anterior = useMemo(() => { const a = puntosPorDim(p, cat, sumarDias(fecha, -13)); return Object.fromEntries(Object.keys(a).map((k) => [k, a[k] - semana[k]])); }, [p, cat, semana, fecha]);
  const hs = useMemo(() => hitos(p, cat), [p, cat]);
  const [dim, setDim] = useState(null);
  const total = Object.values(pts).reduce((a, b) => a + b, 0);
  const global = nivelDe(total, 4);
  const niveles = Object.fromEntries(ORDEN_DIM.map((k) => [k, nivelDe(pts[k])]));
  const sem = Object.values(semana).reduce((a, b) => a + b, 0); const ant = Object.values(anterior).reduce((a, b) => a + b, 0);
  const dias7 = ultimosDias(7, fecha);
  const logrados = hs.filter((h) => h.ok).length;
  const proximos = hs.filter((h) => !h.ok).sort((a, b) => b.v / b.meta - a.v / a.meta).slice(0, 3);
  return (
    <div className="vista">
      <header className="cab">
        <div><div className="sup">Tu progreso real</div><h1>Evolución</h1></div>
        <div className="cab-acc"><button className="icono-btn" aria-label="Ajustes" onClick={() => nav.abrir('ajustes')}><Icono n="ajustes" t={20} /></button></div>
      </header>
      <div className="entrada pila">
        <section className="hero evo-hero">
          <div className="evo-top">
            <Anillo valor={global.frac} total={1} t={104} grosor={8} color="var(--acento2)">
              <div className="centro"><p className="mini mut" style={{ lineHeight: 1 }}>Nivel</p><p className="num" style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.05 }}>{global.nivel}</p></div>
            </Anillo>
            <div className="crece">
              <p className="mini" style={{ color: 'var(--acento2)', fontWeight: 700, letterSpacing: '.12em' }}>NIVEL DE PRÁCTICA</p>
              <p className="num" style={{ fontSize: 22, fontWeight: 700 }}>{total.toLocaleString('es-ES')} <span className="peq mut" style={{ fontFamily: 'var(--f-txt)' }}>puntos</span></p>
              <p className="mini mut">{global.faltan} para el nivel {global.nivel + 1}</p>
              <p className={`mini ${sem >= ant ? 'ok-txt' : 'ambar-txt'}`} style={{ marginTop: 6 }}>{sem ? `+${sem} esta semana` : 'Sin actividad esta semana'}{ant ? ` · ${sem >= ant ? '▲' : '▼'} vs. anterior (${ant})` : ''}</p>
            </div>
          </div>
          <div className="evo-semana">{dias7.map((f) => { const d = p.dias[f]; const on = diaActivo(d); return <span key={f} className={`${on ? 'on' : ''} ${f === fecha ? 'hoy' : ''}`}><i />{inicialDia(f)}</span>; })}
            <span className="evo-racha"><Icono n="fuego" t={15} /><b className="num">{g.racha}</b></span></div>
        </section>

        <section className="panel evo-atributos">
          <div className="entre" style={{ marginBottom: 6 }}><h2 className="evo-h">Atributos</h2><span className="mini mut2">Toca para ver el detalle</span></div>
          <Radar pts={pts} />
          <div className="atributos">
            {ORDEN_DIM.map((k) => { const D = DIMENSIONES[k]; const n = niveles[k]; return (
              <button key={k} className="atributo" style={{ '--c': D.color }} onClick={() => setDim(k)}>
                <span className="atributo-ic"><Icono n={ICONO_DIM[k]} t={17} /></span>
                <span className="crece">
                  <span className="entre"><strong>{D.nombre}</strong><span className="mini"><b className="num" style={{ color: D.color }}>Nv {n.nivel}</b>{semana[k] > 0 && <span className="ok-txt"> · +{semana[k]}</span>}</span></span>
                  <span className="atributo-barra"><i style={{ width: `${Math.max(3, n.frac * 100)}%` }} /></span>
                </span>
              </button>
            ); })}
          </div>
          <p className="mini mut2" style={{ marginTop: 10 }}>Los puntos salen de lo que haces (lecciones, simulaciones, hábitos, repasos). Miden práctica y constancia, no tu inteligencia ni tu personalidad.</p>
        </section>

        <section className="panel">
          <div className="entre" style={{ marginBottom: 10 }}><h2 className="evo-h">Hitos</h2><span className="mini mut2 num">{logrados}/{hs.length}</span></div>
          <div className="hitos">{hs.filter((h) => h.ok).map((h) => <span key={h.t} className="hito ok" title={h.d}><Icono n={h.i} t={18} /><small>{h.t}</small></span>)}</div>
          {proximos.map((h) => <div key={h.t} className="hito-prox"><Icono n={h.i} t={16} /><span className="crece"><span className="entre peq"><span>{h.d}</span><span className="num mut">{h.v}/{h.meta}</span></span><span className="atributo-barra" style={{ '--c': 'var(--acento2)' }}><i style={{ width: `${(h.v / h.meta) * 100}%` }} /></span></span></div>)}
        </section>

        <section className="panel">
          <div className="entre" style={{ marginBottom: 10 }}><h2 className="evo-h">Entreno mental</h2><button className="enlace" onClick={() => nav.tab('habitos', 'calculo')}>Entrenar</button></div>
          <div className="entrenos">{Object.entries(MODOS).map(([k, m]) => { const sup = Object.entries(p.calculo.niveles?.[k] || {}).filter(([, x]) => x.mejor >= SUPERADO).map(([n]) => Number(n)); const max = sup.length ? Math.max(...sup) : 0; return (
            <div key={k} className="entreno"><span className="mini mut">{m.corto}</span><span className="num" style={{ fontSize: 20, fontWeight: 700 }}>{max}<small className="mut2">/10</small></span><span className="niv-mini">{Array.from({ length: 10 }, (_, i) => <i key={i} className={sup.includes(i + 1) ? 'on' : ''} />)}</span></div>
          ); })}</div>
        </section>

        <div className="cifras3">
          <div><b className="num">{g.lecciones}</b><span className="mini mut">lecciones</span></div>
          <div><b className="num">{g.palabras}</b><span className="mini mut">palabras</span></div>
          <div><b className="num">{g.recordadas}</b><span className="mini mut">recordadas</span></div>
          <div><b className="num">{Math.round(g.seg / 60)}</b><span className="mini mut">minutos</span></div>
        </div>

        <div className="duo">
          <button className="ficha informe-btn" onClick={() => nav.abrir('informe', { dias: 7 })}><Icono n="nota" t={22} /><strong>Informe semanal</strong><span className="mini mut2">Con recomendaciones</span></button>
          <button className="ficha informe-btn" onClick={() => nav.abrir('informe', { dias: 30 })}><Icono n="evolucion" t={22} /><strong>Informe mensual</strong><span className="mini mut2">Con recomendaciones</span></button>
        </div>
      </div>
      <Hoja abierta={Boolean(dim)} cerrar={() => setDim(null)} titulo={dim && DIMENSIONES[dim].nombre}>{dim && <DetalleDim k={dim} d={dims[dim]} n={niveles[dim]} />}</Hoja>
    </div>
  );
}

// Radar de seis ejes con el nivel de cada atributo.
function Radar({ pts }) {
  const ks = ORDEN_DIM; const max = Math.max(1, ...ks.map((k) => pts[k]));
  const R = 78, cx = 120, cy = 100;
  const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / ks.length; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v]; };
  const forma = ks.map((k, i) => pt(i, Math.max(0.1, Math.sqrt(pts[k] / max))).join(',')).join(' ');
  return (
    <svg viewBox="0 0 240 200" className="radar" role="img" aria-label="Nivel de cada atributo">
      {[0.25, 0.5, 0.75, 1].map((r) => <polygon key={r} points={ks.map((_, i) => pt(i, r).join(',')).join(' ')} fill="none" stroke="rgba(126,168,255,.14)" />)}
      {ks.map((_, i) => <line key={i} x1={cx} y1={cy} x2={pt(i, 1)[0]} y2={pt(i, 1)[1]} stroke="rgba(126,168,255,.1)" />)}
      <polygon points={forma} fill="color-mix(in srgb, var(--acento) 30%, transparent)" stroke="var(--acento2)" strokeWidth="2" strokeLinejoin="round" className="radar-forma" />
      {ks.map((k, i) => { const [x, y] = pt(i, 1.22); return <text key={k} x={x} y={y + 4} textAnchor="middle" fontSize="10" fontWeight="600" fill={DIMENSIONES[k].color} fontFamily="Onest Variable">{DIMENSIONES[k].nombre.split(' ')[0]}</text>; })}
    </svg>
  );
}

const Cifra = ({ n, t, c }) => <div className="cifra" style={{ '--c': c }}><span className="num">{n}</span><span className="mini mut">{t}</span></div>;

function DetalleDim({ k, d, n }) {
  const { p } = useDatos(); const cat = useCat(); const hab = habilidadesDe(k, p, cat);
  const filas = [['Actividad total', d.total], ['Lecciones completadas', d.lecciones], ['Ejercicios realizados', d.ejercicios], ['Simulaciones', d.sims]];
  if (d.evaluacion !== null) filas.push(['Acierto medio en ejercicios de lecciones', `${Math.round(d.evaluacion * 100)} %`]);
  if (d.sims) filas.push(['Simulaciones con respuesta sólida', `${d.solidas} de ${d.sims}`]);
  if (d.calcPrecision !== null) filas.push(['Precisión media en cálculo', `${Math.round(d.calcPrecision * 100)} %`]);
  if (k === 'comunicacion') filas.push(['Días de vocabulario', d.habitos.vocab]);
  if (k === 'cultura') filas.push(['Preguntas del día', d.habitos.pregunta], ['Días de inglés', d.habitos.ingles], ['Repasos hechos', d.habitos.repaso]);
  const max = Math.max(1, ...d.semanas);
  return (
    <>
      <p className="peq mut">{DIMENSIONES[k].que}</p>
      {n && <div className="entre" style={{ marginTop: 12 }}><span>Nivel <b className="num" style={{ color: DIMENSIONES[k].color }}>{n.nivel}</b></span><span className="mini mut">{n.pts} puntos · {n.faltan} para el siguiente</span></div>}
      <div className="dim-barras grande" style={{ '--c': DIMENSIONES[k].color, margin: '16px 0 4px' }}>{d.semanas.map((v, i) => <i key={i} style={{ height: `${6 + (v / max) * 94}%`, opacity: v ? 1 : 0.25 }}><b className="num">{v || ''}</b></i>)}</div>
      <p className="mini mut2">Acciones por semana, de hace 8 semanas a esta</p>
      <div style={{ marginTop: 14 }}>{filas.map(([a, b]) => <div key={a} className="entre peq" style={{ padding: '7px 0', borderBottom: '1px solid var(--linea)' }}><span className="mut">{a}</span><b className="num">{b}</b></div>)}</div>
      <p className="b-etq" style={{ marginTop: 16 }}>Habilidades trabajadas</p>
      {hab.length ? <ul className="lista-ok">{hab.slice(0, 8).map((x) => <li key={x}><Icono n="ok" t={14} grosor={2.4} /><span className="peq">{x}</span></li>)}</ul> : <p className="peq mut">Aún ninguna lección completada en esta dimensión.</p>}
    </>
  );
}

export function Informe({ dias, fecha }) {
  const { p } = useDatos(); const cat = useCat();
  const inf = useMemo(() => informe(p, cat, dias, fecha), [p, cat, dias, fecha]);
  const filas = [['Días activos', 'activos'], ['Minutos de uso', 'min'], ['Hábitos completados', 'habitos'], ['Lecciones', 'lecciones'], ['Simulaciones', 'sims'], ['Palabras nuevas', 'palabras'], ['Repasos', 'repasos'], ['Sesiones de cálculo', 'calc']];
  return (
    <Capa titulo={dias === 7 ? 'Informe semanal' : 'Informe mensual'}>
      <p className="peq mut" style={{ marginBottom: 12 }}>Del {fechaCorta(inf.ini)} al {fechaCorta(inf.fin)}, comparado con los {dias} días anteriores.</p>
      <div className="panel">
        {filas.map(([t, k]) => { const a = inf.act[k], b = inf.prev[k]; return (
          <div key={k} className="entre peq" style={{ padding: '8px 0', borderBottom: '1px solid var(--linea)' }}>
            <span>{t}</span><span><b className="num">{a}</b> <span className={`mini ${a > b ? 'ok-txt' : a < b ? 'ambar-txt' : 'mut2'}`}>{a > b ? `▲ ${a - b}` : a < b ? `▼ ${b - a}` : '='}</span></span>
          </div>
        ); })}
        {inf.act.precision !== null && <div className="entre peq" style={{ padding: '8px 0' }}><span>Precisión en cálculo</span><b className="num">{Math.round(inf.act.precision * 100)} %{inf.prev.precision !== null && <span className="mini mut2"> (antes {Math.round(inf.prev.precision * 100)} %)</span>}</b></div>}
      </div>
      <div className="titulo-sec"><h2>Recomendaciones</h2></div>
      <div className="pila">{inf.recs.map((r, i) => <div key={i} className="ficha fila" style={{ alignItems: 'flex-start' }}><Icono n="chispa" t={18} style={{ color: 'var(--acento2)', flex: 'none', marginTop: 2 }} /><p className="peq">{r}</p></div>)}</div>
      <p className="mini mut2" style={{ marginTop: 14 }}>Estas cifras cuentan actividad registrada en este dispositivo. No son un diagnóstico.</p>
    </Capa>
  );
}
