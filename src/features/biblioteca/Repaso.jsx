import { useMemo, useState } from 'react';
import { actualizar, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { calificar, dificiles, NOTAS, pendientes, proximos } from '../../data/repaso.js';
import { verItemRepaso } from '../../data/biblioteca.js';
import { diaVacio } from '../../data/diario.js';
import { hoy } from '../../lib/util.js';
import { Barra, Capa, T, useNav, useTiempo, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

const LIMITE = 20;

export function Repaso({ modo = 'hoy' }) {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav();
  useTiempo('segApr');
  const fecha = hoy();
  // La cola se fija al abrir, para que no cambie mientras repasas.
  const cola = useMemo(() => (modo === 'dificiles' ? dificiles(p) : pendientes(p, fecha)).map((x) => ({ ...x, ver: verItemRepaso(x, cat) })).filter((x) => x.ver).slice(0, LIMITE), []);
  const [i, setI] = useState(0); const [visto, setVisto] = useState(false); const [eleg, setEleg] = useState(null); const [res, setRes] = useState([]);
  const it = cola[i];
  const nota = (v) => {
    actualizar((q) => { q.repaso[it.k] = calificar(q.repaso[it.k], v, fecha); const d = (q.dias[fecha] ||= diaVacio()); d.rep = (d.rep || 0) + 1; });
    setRes([...res, v]); setI(i + 1); setVisto(false); setEleg(null);
  };
  if (!cola.length) return (
    <Capa titulo="Repaso">
      <Vacio icono="repaso" titulo={modo === 'dificiles' ? 'No hay elementos difíciles' : 'Nada pendiente hoy'} accion={dificiles(p).length > 0 && modo !== 'dificiles' ? <button className="btn-sec" onClick={() => { nav.atras(); setTimeout(() => nav.abrir('repaso', { modo: 'dificiles' }), 50); }}>Repasar los difíciles ({dificiles(p).length})</button> : null}>
        {proximos(p, fecha) ? `En los próximos 7 días te tocan ${proximos(p, fecha)}.` : 'Las palabras, frases y conceptos que aprendes entran aquí y vuelven a intervalos crecientes.'}
      </Vacio>
    </Capa>
  );
  if (!it) {
    const bien = res.filter((x) => x >= 2).length;
    return (
      <Capa titulo="Repaso completado">
        <div className="fin-lec entrada">
          <div className="fin-anillo"><Icono n="ok" t={40} grosor={2.6} /></div>
          <h1 style={{ fontSize: 24, textAlign: 'center' }}>{res.length} repasados</h1>
          <p className="centro mut">{bien} recordados con soltura · {res.length - bien} volverán antes</p>
          <p className="centro peq mut2">Cuanto mejor los recuerdas, más tardan en volver: así se consolidan sin repetirlos de más.</p>
          <button className="btn ancho" onClick={nav.atras}>Volver</button>
        </div>
      </Capa>
    );
  }
  const v = it.ver;
  const mostrar = visto || eleg !== null;
  return (
    <Capa titulo={modo === 'dificiles' ? 'Repasar difíciles' : 'Repaso de hoy'}>
      <div className="fila" style={{ marginBottom: 14 }}><div className="crece"><Barra v={i / cola.length} /></div><span className="peq num">{i + 1}/{cola.length}</span></div>
      <div className="tarjeta-rep" key={it.k}>
        <p className="b-etq">{v.etq}</p>
        <h2 className={v.opciones ? 'rep-preg' : 'rep-frente'} lang={v.lang}><T>{v.frente}</T></h2>
        {!mostrar && !v.opciones && <p className="peq mut2" style={{ marginTop: 10 }}>{v.pista}</p>}
        {v.opciones && <div className="opciones">{v.opciones.map((o, j) => <button key={j} className={`opcion ${eleg === j ? 'elegida' : ''} ${eleg !== null ? 'vista' : ''}`} style={{ '--c': eleg !== null && (j === v.ok || j === eleg) ? (j === v.ok ? '#3fe0b0' : '#ff6b7d') : 'transparent' }} onClick={() => eleg === null && setEleg(j)}><span><T>{o}</T></span></button>)}</div>}
        {mostrar && <div className="rep-detalle"><p><T>{v.detalle}</T></p>{v.extra && <p className="peq mut" style={{ marginTop: 6, fontStyle: 'italic' }}><T>{v.extra}</T></p>}</div>}
      </div>
      {!mostrar ? <button className="btn ancho" style={{ marginTop: 16 }} onClick={() => setVisto(true)} disabled={Boolean(v.opciones)}>{v.opciones ? 'Elige una opción' : 'Mostrar respuesta'}</button> : (
        <>
          <p className="peq mut centro" style={{ margin: '16px 0 8px' }}>¿Qué tal lo recordabas?</p>
          <div className="notas">{NOTAS.map((n) => <button key={n.v} className={`nota-btn ${n.c}`} onClick={() => nota(eleg !== null && eleg !== v.ok ? Math.min(n.v, 0) : n.v)}>{n.t}</button>)}</div>
        </>
      )}
    </Capa>
  );
}
