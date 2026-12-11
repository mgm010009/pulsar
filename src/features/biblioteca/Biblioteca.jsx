import { useMemo, useState } from 'react';
import { actualizar, useDatos } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { conceptosAprendidos, ideasAprendidas, reflexionesAprendidas, verItemRepaso } from '../../data/biblioteca.js';
import { pendientes, dificiles } from '../../data/repaso.js';
import { historialVocab } from '../../data/diario.js';
import { AREAS, ORDEN_AREAS, TIPOS_VOCAB, area } from '../../content/areas.js';
import { clave, fechaCorta, hoy } from '../../lib/util.js';
import { hayIA } from '../../ia/cliente.js';
import { relacionar } from '../../ia/tareas.js';
import { Capa, T, useAviso, useNav, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

const SECCIONES = [['conceptos', 'Conceptos'], ['ideas', 'Ideas'], ['reflexiones', 'Reflexiones'], ['palabras', 'Palabras'], ['lecciones', 'Lecciones'], ['sims', 'Simulaciones'], ['repasar', 'Por repasar']];

export function Biblioteca() {
  const { p } = useDatos(); const cat = useCat(); const nav = useNav();
  const [sec, setSec] = useState('conceptos'); const [q, setQ] = useState(''); const [ar, setAr] = useState('todas'); const [fav, setFav] = useState(false);
  const f = clave(q);
  const conceptos = useMemo(() => conceptosAprendidos(p, cat), [p.lecciones, cat]);
  const pasa = (txts, areaId, esFav) => (!f || txts.some((t) => clave(t || '').includes(f))) && (ar === 'todas' || areaId === ar) && (!fav || esFav);

  let cuerpo;
  if (sec === 'conceptos') {
    const l = conceptos.filter((c) => pasa([c.termino, c.definicion, c.leccion], c.area, p.favoritos.conceptos.includes(c.k))).sort((a, b) => b.fecha.localeCompare(a.fecha));
    cuerpo = l.length ? <div className="pila">{l.map((c) => <Concepto key={c.k} c={c} todos={conceptos} />)}</div> : <Vacio icono="libro" titulo="Aún no hay conceptos">Al terminar una lección, sus conceptos clave aparecen aquí.</Vacio>;
  } else if (sec === 'ideas') {
    const l = ideasAprendidas(p, cat).filter((x) => pasa([x.texto, x.leccion], x.area, true)).sort((a, b) => b.fecha.localeCompare(a.fecha));
    cuerpo = l.length ? <div className="pila">{l.map((x) => <div key={x.k} className="ficha"><p className="peq"><T>{x.texto}</T></p><Pie area={x.area} txt={x.leccion} onClick={() => nav.abrir('leccion', { id: x.leccionId })} /></div>)}</div> : <Vacio icono="chispa" titulo="Aún no hay ideas">Las ideas clave de cada lección terminada se guardan aquí.</Vacio>;
  } else if (sec === 'reflexiones') {
    const l = reflexionesAprendidas(p, cat).filter((x) => pasa([x.frase, x.texto], x.area, true));
    const notas = p.notas.filter((n) => (!f || clave(n.texto + (n.titulo || '')).includes(f)) && ar === 'todas').slice().reverse();
    cuerpo = (l.length || notas.length) ? <div className="pila">
      {notas.map((n) => <div key={n.id} className="ficha nota"><p className="mini mut2">Tu reflexión · {fechaCorta(n.fecha)}</p>{n.titulo && <p className="peq" style={{ fontWeight: 600, marginTop: 4 }}>{n.titulo}</p>}<p className="peq" style={{ marginTop: 4 }}>{n.texto}</p><button className="enlace mini" style={{ marginTop: 6 }} onClick={() => confirm('¿Borrar esta reflexión?') && actualizar((x) => { x.notas = x.notas.filter((y) => y.id !== n.id); })}>Borrar</button></div>)}
      {l.map((x) => <div key={x.k} className="ficha"><p style={{ fontFamily: 'var(--f-tit)', fontWeight: 600 }}><T>{x.frase}</T></p><p className="peq mut" style={{ marginTop: 4 }}><T>{x.texto}</T></p><Pie area={x.area} txt={x.leccion} /></div>)}
    </div> : <Vacio icono="nota" titulo="Aún no hay reflexiones">Aquí se guardan las reflexiones de las lecciones y las que anotes en la pregunta del día.</Vacio>;
  } else if (sec === 'palabras') {
    const todas = historialVocab(p).flatMap((d) => d.palabras.map((w) => ({ w, fecha: d.fecha }))).filter(({ w }) => cat.vocabPor.has(w));
    const l = todas.filter(({ w }) => { const v = cat.vocabPor.get(w); return (!f || clave(v.p + v.d).includes(f)) && (!fav || p.favoritos.vocab.includes(w)); });
    cuerpo = <>
      <p className="peq mut" style={{ marginBottom: 10 }}>{todas.length} palabras y expresiones aprendidas · {p.favoritos.vocab.length} favoritas</p>
      {l.length ? <div className="pila">{l.slice(0, 200).map(({ w, fecha }) => { const v = cat.vocabPor.get(w); return <div key={w} className="ficha"><div className="entre"><strong style={{ fontFamily: 'var(--f-tit)' }}>{v.p}</strong><span className="fila" style={{ gap: 6 }}>{p.favoritos.vocab.includes(w) && <Icono n="estrella" t={14} style={{ color: 'var(--ambar)' }} />}<span className="mini mut2">{TIPOS_VOCAB[v.t]} · {fechaCorta(fecha)}</span></span></div><p className="peq mut" style={{ marginTop: 3 }}>{v.d}</p></div>; })}</div> : <Vacio icono="palabra" titulo="Nada que mostrar" />}
    </>;
  } else if (sec === 'lecciones') {
    const ids = Object.keys(p.lecciones).filter((id) => cat.lecciones.has(id) && (p.lecciones[id].fin || p.favoritos.lecciones.includes(id)));
    const l = ids.map((id) => ({ id, ...cat.lecciones.get(id), st: p.lecciones[id] })).filter((x) => pasa([x.leccion.titulo, x.programa.titulo], x.programa.area, p.favoritos.lecciones.includes(x.id))).sort((a, b) => (b.st.fin || '').localeCompare(a.st.fin || ''));
    cuerpo = l.length ? <div className="pila">{l.map((x) => (
      <button key={x.id} className="ficha entre" onClick={() => nav.abrir('leccion', { id: x.id })}>
        <span style={{ textAlign: 'left' }}><span className="mini" style={{ color: area(x.programa.area).color, fontWeight: 700 }}>{area(x.programa.area).corto}{x.st.fin ? ` · ${fechaCorta(x.st.fin)}` : ' · guardada'}{x.st.consolida === false ? ' · repasar' : ''}</span><strong style={{ display: 'block', fontWeight: 600 }}>{x.leccion.titulo}</strong></span>
        {p.favoritos.lecciones.includes(x.id) ? <Icono n="marcador" t={17} style={{ color: 'var(--ambar)', flex: 'none' }} /> : <Icono n="derecha" t={16} style={{ flex: 'none' }} />}
      </button>
    ))}</div> : <Vacio icono="aprender" titulo="Aún no hay lecciones">Las lecciones terminadas o guardadas (con el marcador) aparecen aquí.</Vacio>;
  } else if (sec === 'sims') {
    const l = p.sims.slice().reverse().map((s) => ({ ...s, sim: cat.simPor.get(s.id) })).filter((x) => x.sim && pasa([x.sim.titulo], x.sim.area, true));
    cuerpo = l.length ? <div className="pila">{l.map((x, i) => { const fin = x.sim.nodos[x.final]?.final; return (
      <button key={i} className="ficha" onClick={() => nav.abrir('sim', { id: x.id })} style={{ textAlign: 'left' }}>
        <span className="mini mut2">{fechaCorta(x.fecha)} · {area(x.sim.area).corto}</span>
        <strong style={{ display: 'block', fontWeight: 600 }}>{x.sim.titulo}</strong>
        {fin && <span className="peq mut" style={{ display: 'block', marginTop: 2 }}>Final: {fin.titulo}</span>}
      </button>
    ); })}</div> : <Vacio icono="practica" titulo="Aún no has jugado ninguna" />;
  } else {
    const pend = pendientes(p, hoy()); const dif = dificiles(p);
    const l = Object.entries(p.repaso).map(([k, x]) => ({ k, ...x, ver: verItemRepaso(x, cat) })).filter((x) => x.ver && (!f || clave(x.ver.frente).includes(f))).sort((a, b) => a.due.localeCompare(b.due));
    cuerpo = <>
      <div className="duo" style={{ marginBottom: 12 }}>
        <button className="ficha" onClick={() => nav.abrir('repaso')}><p className="num" style={{ fontSize: 24, fontWeight: 700 }}>{pend.length}</p><p className="peq mut">pendientes hoy</p></button>
        <button className="ficha" onClick={() => nav.abrir('repaso', { modo: 'dificiles' })}><p className="num" style={{ fontSize: 24, fontWeight: 700 }}>{dif.length}</p><p className="peq mut">marcados difíciles</p></button>
      </div>
      {l.length ? <div className="pila">{l.slice(0, 150).map((x) => <div key={x.k} className="ficha entre"><span className="crece"><span className="mini mut2">{x.ver.etq}</span><span className="peq cortar" style={{ display: 'block' }}>{x.ver.frente}</span></span><span className="mini" style={{ color: x.due <= hoy() ? 'var(--ambar)' : 'var(--texto3)', flex: 'none' }}>{x.due <= hoy() ? 'hoy' : fechaCorta(x.due)}</span></div>)}</div> : <Vacio icono="repaso" titulo="Nada en el repaso todavía" />}
    </>;
  }

  return (
    <Capa titulo="Biblioteca">
      <div className="fila"><div style={{ position: 'relative', flex: 1 }}><Icono n="buscar" t={18} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--texto3)' }} /><input className="campo" style={{ paddingLeft: 38 }} placeholder="Buscar en lo que has aprendido" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <button className={`icono-btn ${fav ? 'on' : ''}`} style={{ height: 46, width: 46 }} aria-label="Solo favoritos" aria-pressed={fav} onClick={() => setFav(!fav)}><Icono n="estrella" t={19} /></button></div>
      <div className="chips" style={{ margin: '12px -18px 8px' }}>{SECCIONES.map(([k, n]) => <button key={k} className={`chip ${sec === k ? 'on' : ''}`} onClick={() => setSec(k)}>{n}</button>)}</div>
      {!['palabras', 'repasar'].includes(sec) && <div className="chips" style={{ margin: '0 -18px 14px' }}>
        <button className={`chip ${ar === 'todas' ? 'on' : ''}`} style={{ height: 24 }} onClick={() => setAr('todas')}>Todas las áreas</button>
        {ORDEN_AREAS.map((k) => <button key={k} className={`chip ${ar === k ? 'on' : ''}`} style={{ height: 24 }} onClick={() => setAr(k)}><span className="punto" style={{ background: AREAS[k].color }} />{AREAS[k].corto}</button>)}
      </div>}
      <div key={sec} className="entrada">{cuerpo}</div>
    </Capa>
  );
}

const Pie = ({ area: a, txt, onClick }) => <p className="mini mut2" style={{ marginTop: 6, display: 'flex', gap: 6, alignItems: 'center' }} onClick={onClick}><span className="punto" style={{ background: area(a).color }} />{area(a).corto} · {txt}</p>;

function Concepto({ c, todos }) {
  const { p } = useDatos(); const avisar = useAviso(); const [cargando, setCargando] = useState(false); const [abierto, setAbierto] = useState(false);
  const esFav = p.favoritos.conceptos.includes(c.k); const rel = p.relaciones[c.k];
  const otros = todos.filter((x) => x.k !== c.k);
  const pedirRel = async () => {
    setCargando(true);
    try { const r = await relacionar({ ...c, area: area(c.area).largo }, otros.map((x) => ({ ...x, area: area(x.area).corto }))); actualizar((q) => { q.relaciones[c.k] = r; }); setAbierto(true); }
    catch (e) { avisar(e.message, 'mal'); } finally { setCargando(false); }
  };
  return (
    <div className="ficha concepto-bib" style={{ '--c': area(c.area).color }}>
      <div className="entre" style={{ alignItems: 'flex-start' }}><strong style={{ fontFamily: 'var(--f-tit)' }}>{c.termino}</strong>
        <button className={`icono-btn ${esFav ? 'on' : ''}`} style={{ width: 32, height: 32, borderRadius: 10 }} aria-label="Favorito" onClick={() => actualizar((q) => { const l = q.favoritos.conceptos; const i = l.indexOf(c.k); i >= 0 ? l.splice(i, 1) : l.push(c.k); })}><Icono n="estrella" t={15} /></button></div>
      <p className="peq mut" style={{ marginTop: 4 }}><T>{c.definicion}</T></p>
      <Pie area={c.area} txt={c.leccion} />
      {rel ? <button className="enlace mini" style={{ marginTop: 8 }} onClick={() => setAbierto(!abierto)}><Icono n="enlace" t={13} /> {abierto ? 'Ocultar relaciones' : `Relacionado con ${rel.length} conceptos`}</button>
        : hayIA() && otros.length >= 2 && <button className="enlace mini" style={{ marginTop: 8 }} onClick={pedirRel} disabled={cargando}>{cargando ? 'Buscando relaciones…' : '✦ Relacionar con otras áreas'}</button>}
      {abierto && rel && <div className="pila" style={{ marginTop: 8 }}>{rel.map((r, i) => <div key={i} className="hueco"><p className="peq" style={{ fontWeight: 600 }}>{r.termino}</p><p className="mini mut" style={{ marginTop: 2 }}>{r.explicacion}</p></div>)}</div>}
    </div>
  );
}
