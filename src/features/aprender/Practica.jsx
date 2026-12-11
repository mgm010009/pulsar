import { useEffect, useRef, useState } from 'react';
import { actualizar, guardarContenido, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { simsRecomendadas } from '../../data/recomendar.js';
import { diaVacio } from '../../data/diario.js';
import { AREAS, ORDEN_AREAS, area } from '../../content/areas.js';
import { hoy } from '../../lib/util.js';
import { hayIA } from '../../ia/cliente.js';
import { generarSimulacion } from '../../ia/tareas.js';
import { Capa, T, useAviso, useNav, useTiempo, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

const MARCAS = { calma: 'Calma', firmeza: 'Firmeza', retirada: 'Retirada', impulso: 'Impulso', empatia: 'Empatía', analisis: 'Análisis', evasion: 'Evasión' };
const VALOR = { solida: ['Respuesta sólida', '#3fe0b0'], razonable: ['Razonable, con matices', '#ffb547'], arriesgada: ['Arriesgada', '#ff6b7d'] };

export function Practica() {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav(); const avisar = useAviso();
  const [filtro, setFiltro] = useState('todas'); const [creando, setCreando] = useState(null);
  const recs = simsRecomendadas(p, cat);
  const para = recs.filter((r) => r.preparada && !r.hecha).slice(0, 3);
  const lista = recs.filter((r) => filtro === 'todas' || r.sim.area === filtro);
  const crear = async (areaId) => {
    setCreando(areaId);
    try { const s = await generarSimulacion(areaId, cat, p); await guardarContenido([s]); avisar('Situación creada'); nav.abrir('sim', { id: s.id }); }
    catch (e) { avisar(e.message, 'mal'); } finally { setCreando(null); }
  };
  return (
    <Capa titulo="Poner en práctica">
      <div className="practica-cab">
        <p className="mut">Situaciones en las que decides qué hacer. Los personajes reaccionan a tus decisiones y al final ves las consecuencias, qué hiciste bien y qué podrías mejorar.</p>
      </div>
      {para.length > 0 && <>
        <div className="titulo-sec"><h2>Recomendadas para ti</h2></div>
        <div className="pila">{para.map((r) => <FilaSim key={r.sim.id} r={r} destacada />)}</div>
      </>}
      <div className="titulo-sec"><h2>Todas</h2></div>
      <div className="chips" style={{ marginBottom: 12 }}>
        <button className={`chip ${filtro === 'todas' ? 'on' : ''}`} onClick={() => setFiltro('todas')}>Todas</button>
        {ORDEN_AREAS.filter((k) => cat.sims.some((s) => s.area === k)).map((k) => <button key={k} className={`chip ${filtro === k ? 'on' : ''}`} onClick={() => setFiltro(k)}>{AREAS[k].corto}</button>)}
      </div>
      <div className="pila">{lista.map((r) => <FilaSim key={r.sim.id} r={r} />)}</div>
      {!lista.length && <Vacio icono="practica" titulo="No hay situaciones en esta área" />}
      <div className="panel" style={{ marginTop: 18 }}>
        <div className="fila"><Icono n="ia" t={22} style={{ color: 'var(--acento2)' }} /><strong>Crear una situación nueva</strong></div>
        <p className="peq mut" style={{ marginTop: 6 }}>{hayIA() ? 'La IA escribe una situación nueva del área que elijas, adaptada a las lecciones que ya has hecho.' : 'Necesita la IA activada en Ajustes.'}</p>
        {hayIA() && <div className="fila" style={{ flexWrap: 'wrap', gap: 6, marginTop: 10 }}>{ORDEN_AREAS.map((k) => <button key={k} className="chip" disabled={Boolean(creando)} onClick={() => crear(k)}>{creando === k ? <span className="cargando" style={{ width: 12, height: 12 }} /> : null}{AREAS[k].corto}</button>)}</div>}
      </div>
    </Capa>
  );
}

function FilaSim({ r, destacada }) {
  const nav = useNav(); const cat = useCat(); const { p } = useDatos(); const a = area(r.sim.area);
  const ult = p.sims.filter((x) => x.id === r.sim.id).at(-1);
  const falta = r.rel.find((id) => !p.lecciones[id]?.fin);
  return (
    <button className={`sim-fila ${destacada ? 'dest' : ''}`} style={{ '--c': a.color }} onClick={() => nav.abrir('sim', { id: r.sim.id })}>
      <span className="sim-ic"><Icono n="practica" t={20} /></span>
      <span className="crece" style={{ textAlign: 'left' }}>
        <span className="mini" style={{ color: a.color, fontWeight: 700 }}>{a.corto} · nivel {r.sim.nivel}{r.sim.ia ? ' · IA' : ''}</span>
        <strong style={{ display: 'block', fontFamily: 'var(--f-tit)', margin: '2px 0' }}>{r.sim.titulo}</strong>
        <span className="peq mut" style={{ display: 'block' }}>{r.sim.resumen}</span>
        {ult ? <span className="mini" style={{ display: 'block', marginTop: 6, color: VALOR[ult.valoracion]?.[1] }}>Jugada · {VALOR[ult.valoracion]?.[0]}</span>
          : !r.preparada && falta ? <span className="mini mut2" style={{ display: 'block', marginTop: 6 }}>Te ayudará antes: «{cat.lecciones.get(falta)?.leccion.titulo}»</span> : null}
      </span>
    </button>
  );
}

export function Simulacion({ id }) {
  const cat = useCat(); const nav = useNav(); const { p } = useDatos();
  useTiempo('segApr');
  const s = cat.simPor.get(id);
  const [nodo, setNodo] = useState(s?.inicio); const [camino, setCamino] = useState([]); const [guardado, setGuardado] = useState(false);
  const fondo = useRef(null);
  useEffect(() => { fondo.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [nodo]);
  const n = s?.nodos[nodo];
  useEffect(() => {
    if (!n?.final || guardado) return;
    setGuardado(true);
    actualizar((q) => { q.sims.push({ id: s.id, fecha: hoy(), final: nodo, valoracion: n.final.valoracion, marcas: camino.map((c) => c.o.marca).filter(Boolean), area: s.area }); const d = (q.dias[hoy()] ||= diaVacio()); d.sims = (d.sims || 0) + 1; });
  }, [nodo]);
  if (!s) return <Capa titulo="Simulación"><Vacio titulo="Esta situación ya no existe" /></Capa>;
  const a = area(s.area);
  const elegir = (o) => { setCamino([...camino, { nodo, o }]); setNodo(o.va); };
  const reiniciar = () => { setNodo(s.inicio); setCamino([]); setGuardado(false); document.querySelector('.capa')?.scrollTo(0, 0); };
  const pers = (k) => (k === 'tu' ? { nombre: 'Tú', color: 'tu' } : s.personajes?.[k] || { nombre: k, color: 'a' });
  return (
    <Capa titulo={s.titulo}>
      <div className="sim-escena" style={{ '--c': a.color }}>
        <div className="sim-luz" aria-hidden="true" />
        <p className="mini" style={{ color: a.color, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase' }}>{a.nombre} · nivel {s.nivel}</p>
        <p className="peq mut" style={{ marginTop: 6 }}>{s.resumen}</p>
        <div className="sim-reparto">{Object.entries(s.personajes || {}).map(([k, x]) => <span key={k} className={`avatar c-${x.color || 'a'}`} title={x.rol}><i>{x.nombre[0]}</i><small>{x.nombre}{x.rol ? ` · ${x.rol}` : ''}</small></span>)}</div>
      </div>
      <div className="sim-hilo">
        {[...camino.map((c) => c.nodo), nodo].map((k, i) => { const x = s.nodos[k]; if (!x || x.final) return null; const eleccion = camino[i]?.o; return (
          <div key={`${k}${i}`} className="sim-paso">
            {x.escena && <p className="sim-narra"><T>{x.escena}</T></p>}
            {(x.dialogo || []).map((d, j) => { const pe = pers(d.quien); return (
              <div key={j} className={`burb sim ${d.quien === 'tu' ? 'yo' : ''} c-${pe.color}`} style={{ animationDelay: `${j * 0.35}s` }}>
                <span className="burb-q">{pe.nombre}{d.gesto && <em> · {d.gesto}</em>}</span><T>{d.dice}</T>
              </div>
            ); })}
            {eleccion && <div className="sim-eleccion"><Icono n="flecha" t={15} /><span><T>{eleccion.texto}</T></span></div>}
          </div>
        ); })}
        {n && !n.final && (
          <div className="opciones sim-opciones" key={nodo}>
            <p className="b-etq">¿Qué haces?</p>
            {n.opciones.map((o, i) => <button key={i} className="opcion" style={{ animationDelay: `${0.2 + i * 0.08}s` }} onClick={() => elegir(o)}><span><T>{o.texto}</T></span></button>)}
          </div>
        )}
        {n?.final && <Final f={n.final} camino={camino} s={s} reiniciar={reiniciar} />}
        <div ref={fondo} />
      </div>
    </Capa>
  );
}

function Final({ f, camino, s, reiniciar }) {
  const cat = useCat(); const nav = useNav();
  const [t, c] = VALOR[f.valoracion] || VALOR.razonable;
  const marcas = camino.map((x) => x.o.marca).filter(Boolean);
  const rel = (s.lecciones || []).map((id) => cat.lecciones.get(id)).filter(Boolean);
  return (
    <div className="sim-final entrada" style={{ '--v': c }}>
      <div className="sim-final-cab"><span className="sim-valor" style={{ color: c, borderColor: `${c}66`, background: `${c}14` }}>{t}</span><h3>{f.titulo}</h3></div>
      <p><T>{f.consecuencias}</T></p>
      {marcas.length > 0 && <div className="fila" style={{ flexWrap: 'wrap', gap: 6 }}><span className="mini mut2">Tu camino:</span>{marcas.map((m, i) => <span key={i} className="chip">{MARCAS[m]}</span>)}</div>}
      {f.bien?.length > 0 && <div><p className="b-etq" style={{ color: 'var(--ok)' }}>Lo que hiciste bien</p><ul className="lista-ok">{f.bien.map((x, i) => <li key={i}><Icono n="ok" t={15} grosor={2.4} /><span><T>{x}</T></span></li>)}</ul></div>}
      {f.mejorar?.length > 0 && <div><p className="b-etq" style={{ color: 'var(--ambar)' }}>Qué podrías mejorar</p><ul className="lista-ok mejora">{f.mejorar.map((x, i) => <li key={i}><Icono n="chispa" t={15} /><span><T>{x}</T></span></li>)}</ul></div>}
      {f.alternativa && <div className="b-coment"><Icono n="diana" t={17} /><p className="peq"><b>Alternativa: </b><T>{f.alternativa}</T></p></div>}
      {(f.conceptos?.length > 0 || rel.length > 0) && <div><p className="b-etq">Relacionado con lo que has aprendido</p>
        <div className="fila" style={{ flexWrap: 'wrap', gap: 6 }}>{(f.conceptos || []).map((x, i) => <span key={i} className="chip">{x}</span>)}</div>
        <div className="pila" style={{ marginTop: 8 }}>{rel.map((x) => <button key={x.leccion.id} className="ficha entre" onClick={() => nav.abrir('leccion', { id: x.leccion.id })}><span className="peq" style={{ textAlign: 'left' }}>{x.leccion.titulo}</span><Icono n="derecha" t={16} /></button>)}</div>
      </div>}
      <p className="mini mut2">Muchas situaciones admiten más de una respuesta razonable. Prueba otro camino para comparar.</p>
      <div className="fila"><button className="btn-sec crece" onClick={reiniciar}><Icono n="cambiar" t={17} />Probar otro camino</button><button className="btn crece" onClick={nav.atras}>Terminar</button></div>
    </div>
  );
}
