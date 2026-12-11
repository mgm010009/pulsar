import { useMemo, useState } from 'react';
import { useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { generales, habilidadesDe, informe, porDimension } from '../../data/estadisticas.js';
import { diaActivo, habitosHechos } from '../../data/diario.js';
import { DIMENSIONES, ORDEN_DIM, area } from '../../content/areas.js';
import { MODOS } from '../../lib/calculo.js';
import { fechaCorta, inicialDia, ultimosDias } from '../../lib/util.js';
import { Capa, Hoja, useNav, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';
import { Mini } from '../habitos/Calculo.jsx';

const horas = (s) => (s < 3600 ? `${Math.round(s / 60)} min` : `${(s / 3600).toFixed(1).replace('.', ',')} h`);

export function Evolucion({ fecha }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav();
  const g = useMemo(() => generales(p, cat), [p, cat]);
  const dims = useMemo(() => porDimension(p, cat), [p, cat]);
  const [dim, setDim] = useState(null);
  const [modo, setModo] = useState('rapidas');
  const dias = ultimosDias(35, fecha);
  const sesiones = p.calculo.sesiones.filter((s) => s.modo === modo).slice(-15);
  return (
    <div className="vista">
      <header className="cab">
        <div><div className="sup">Actividad y resultados reales</div><h1>Evolución</h1></div>
        <div className="cab-acc"><button className="icono-btn" aria-label="Ajustes" onClick={() => nav.abrir('ajustes')}><Icono n="ajustes" t={20} /></button></div>
      </header>
      <div className="entrada pila">
        <section className="hero constancia">
          <div className="entre">
            <div><p className="mini" style={{ color: 'var(--acento2)', fontWeight: 700, letterSpacing: '.12em' }}>CONSTANCIA</p><p className="num" style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.05 }}>{dias.filter((f) => diaActivo(p.dias[f])).length}<span style={{ fontSize: 16, color: 'var(--texto2)' }}> / 35 días</span></p></div>
            <div style={{ textAlign: 'right' }}><p className="num" style={{ fontSize: 22, fontWeight: 700 }}>{g.racha}</p><p className="mini mut">{g.racha === 1 ? 'día seguido' : 'días seguidos'}</p></div>
          </div>
          <div className="calor">{dias.map((f) => { const d = p.dias[f]; const n = d ? habitosHechos(d) + (d.lecc ? 1 : 0) + (d.sims ? 1 : 0) : 0; return <span key={f} className={`calor-c n${Math.min(4, n)} ${f === fecha ? 'hoy' : ''}`} title={`${fechaCorta(f)}: ${n} actividades`} />; })}</div>
          <div className="calor-dias">{dias.slice(0, 7).map((f) => <span key={f}>{inicialDia(f)}</span>)}</div>
          <p className="mini mut" style={{ marginTop: 10 }}>{g.activos} {g.activos === 1 ? "día activo" : "días activos"} en total · {horas(g.seg)} de uso, {horas(g.segApr)} aprendiendo. Un día sin usarla no borra nada.</p>
        </section>

        <div className="cifras">
          <Cifra n={g.palabras} t="palabras aprendidas" c="#4f8dff" />
          <Cifra n={g.recordadas} t="palabras recordadas en el repaso" c="#7cc4ff" />
          <Cifra n={g.lecciones} t="lecciones completadas" c="#9b8cff" />
          <Cifra n={g.programas} t="programas completados" c="#c08cff" />
          <Cifra n={g.sims} t="simulaciones realizadas" c="#2fd0e8" />
          <Cifra n={g.calculo} t="sesiones de cálculo" c="#3fe0b0" />
        </div>
      </div>

      <div className="titulo-sec"><h2>Seis dimensiones</h2></div>
      <p className="mini mut2" style={{ margin: '-4px 2px 10px' }}>Acciones por semana en las últimas 8 semanas. Cuentan lo que has hecho; no miden tu inteligencia ni tu personalidad.</p>
      <div className="dims">
        {ORDEN_DIM.map((k) => { const d = dims[k]; const D = DIMENSIONES[k]; const max = Math.max(1, ...d.semanas); return (
          <button key={k} className="dim" style={{ '--c': D.color }} onClick={() => setDim(k)}>
            <span className="entre"><strong>{D.nombre}</strong><span className="num" style={{ color: D.color, fontWeight: 700 }}>{d.total}</span></span>
            <span className="dim-barras">{d.semanas.map((v, i) => <i key={i} style={{ height: `${8 + (v / max) * 92}%`, opacity: v ? 1 : 0.25 }} />)}</span>
          </button>
        ); })}
      </div>

      <div className="titulo-sec"><h2>Cálculo mental</h2></div>
      <div className="panel">
        <div className="segmentos" style={{ marginBottom: 12 }}>{Object.entries(MODOS).map(([k, m]) => <button key={k} className={modo === k ? 'on' : ''} onClick={() => setModo(k)}>{m.corto}</button>)}</div>
        {sesiones.length < 1 ? <Vacio icono="calculo" titulo="Sin sesiones en este modo" /> : <>
          <div className="entre peq"><span className="mut">Precisión por sesión</span><span>Nivel actual <b className="num">{p.calculo.nivel[modo]}</b></span></div>
          <div style={{ margin: '10px 0' }}><Mini serie={sesiones.map((s) => s.precision)} color="#9b8cff" alto={70} /></div>
          <div className="entre peq"><span className="mut">Tiempo medio por operación</span><span className="num">{(sesiones.at(-1).msMedio / 1000).toFixed(1).replace('.', ',')} s{sesiones.length > 1 && <span className={sesiones.at(-1).msMedio <= sesiones[0].msMedio ? 'ok-txt' : 'ambar-txt'}> ({sesiones.at(-1).msMedio <= sesiones[0].msMedio ? '▼' : '▲'} desde {(sesiones[0].msMedio / 1000).toFixed(1).replace('.', ',')} s)</span>}</span></div>
          <div style={{ margin: '10px 0 0' }}><Mini serie={(() => { const mx = Math.max(...sesiones.map((s) => s.msMedio)); return sesiones.map((s) => 1 - s.msMedio / (mx * 1.15)); })()} color="#3fe0b0" alto={44} /></div>
          <p className="mini mut2" style={{ marginTop: 6 }}>Arriba es mejor: más rápido.</p>
        </>}
      </div>

      <div className="titulo-sec"><h2>Temas más trabajados</h2></div>
      <div className="panel">
        {!g.temas.length ? <p className="peq mut">Aparecerán al completar lecciones y simulaciones.</p> : g.temas.map(([a, n]) => (
          <div key={a} style={{ marginBottom: 10 }}><div className="entre peq"><span>{area(a).largo}</span><span className="num">{n}</span></div><div className="barra-prog" style={{ marginTop: 5 }}><i style={{ width: `${(n / g.temas[0][1]) * 100}%`, background: area(a).color, boxShadow: `0 0 10px ${area(a).color}` }} /></div></div>
        ))}
      </div>

      <div className="titulo-sec"><h2>Informes</h2></div>
      <div className="duo">
        <button className="ficha informe-btn" onClick={() => nav.abrir('informe', { dias: 7 })}><Icono n="nota" t={22} /><strong>Semanal</strong><span className="mini mut2">Últimos 7 días</span></button>
        <button className="ficha informe-btn" onClick={() => nav.abrir('informe', { dias: 30 })}><Icono n="evolucion" t={22} /><strong>Mensual</strong><span className="mini mut2">Últimos 30 días</span></button>
      </div>

      <Hoja abierta={Boolean(dim)} cerrar={() => setDim(null)} titulo={dim && DIMENSIONES[dim].nombre}>{dim && <DetalleDim k={dim} d={dims[dim]} />}</Hoja>
    </div>
  );
}

const Cifra = ({ n, t, c }) => <div className="cifra" style={{ '--c': c }}><span className="num">{n}</span><span className="mini mut">{t}</span></div>;

function DetalleDim({ k, d }) {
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
