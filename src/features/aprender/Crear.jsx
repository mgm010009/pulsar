import { useState } from 'react';
import { actualizar, guardarContenido } from '../../data/store.js';
import { useCat } from '../../data/contexto.js';
import { AREAS, AREA_LIBRE, ORDEN_AREAS } from '../../content/areas.js';
import { hayIA } from '../../ia/cliente.js';
import { fijarIds, proponerPrograma } from '../../ia/tareas.js';
import { Capa, useAviso, useNav } from '../../ui/base.jsx';
import { Icono } from '../../ui/iconos.jsx';

const IDEAS = ['Quiero aprender a detectar manipulaciones psicológicas', 'Quiero entender cómo negociar mejor', 'Quiero aprender los fundamentos de la filosofía clásica', 'Quiero mejorar mi memoria y mi forma de estudiar'];

export function CrearPrograma() {
  const cat = useCat(); const nav = useNav(); const avisar = useAviso();
  const [texto, setTexto] = useState(''); const [estado, setEstado] = useState('escribir'); const [error, setError] = useState('');
  const [prop, setProp] = useState(null);
  const ia = hayIA();
  const proponer = async () => {
    setEstado('cargando'); setError('');
    try { setProp(await proponerPrograma(texto.trim(), cat)); setEstado('editar'); }
    catch (e) { setError(e.message); setEstado('escribir'); }
  };
  const guardar = async () => {
    const prog = fijarIds(prop);
    await guardarContenido([prog]);
    actualizar((q) => { q.programas = [...q.programas, prog.id]; });
    avisar('Programa añadido a tus programas');
    nav.atras(); setTimeout(() => nav.abrir('programa', { id: prog.id }), 60);
  };
  const cambiar = (f) => setProp((x) => { const y = structuredClone(x); f(y); return y; });

  if (!ia) return (
    <Capa titulo="Nuevo tema">
      <div className="panel">
        <Icono n="ia" t={28} style={{ color: 'var(--acento2)' }} />
        <h3 style={{ marginTop: 8 }}>Necesita la IA activada</h3>
        <p className="peq mut" style={{ marginTop: 6 }}>Para crear programas sobre cualquier tema, Púlsar usa la IA de Anthropic (Claude) con tu propia clave, de pago por uso. Se añade en Ajustes y solo se guarda en este móvil. Todo lo demás funciona sin ella.</p>
        <button className="btn ancho" style={{ marginTop: 14 }} onClick={() => nav.abrir('ajustes')}>Ir a Ajustes</button>
      </div>
    </Capa>
  );

  if (estado === 'editar' && prop) return (
    <Capa titulo="Revisa el programa">
      <p className="peq mut" style={{ marginBottom: 12 }}>Cambia lo que quieras antes de añadirlo. Las lecciones se escriben una a una cuando las abras, y se guardan.</p>
      <label className="etq" htmlFor="pt">Título</label>
      <input id="pt" className="campo" value={prop.titulo} onChange={(e) => cambiar((y) => { y.titulo = e.target.value; })} />
      <label className="etq" htmlFor="pd">Descripción</label>
      <textarea id="pd" className="campo" style={{ minHeight: 70 }} value={prop.descripcion} onChange={(e) => cambiar((y) => { y.descripcion = e.target.value; })} />
      <label className="etq">Área</label>
      <div className="fila" style={{ flexWrap: 'wrap', gap: 6 }}>
        {[...ORDEN_AREAS, 'libre'].map((k) => <button key={k} className={`chip ${prop.area === k ? 'on' : ''}`} onClick={() => cambiar((y) => { y.area = k; })}>{(AREAS[k] || AREA_LIBRE).corto}</button>)}
      </div>
      <label className="etq">Nivel</label>
      <div className="segmentos">{[1, 2, 3].map((n) => <button key={n} className={prop.nivel === n ? 'on' : ''} onClick={() => cambiar((y) => { y.nivel = n; })}>{['', 'Inicial', 'Intermedio', 'Avanzado'][n]}</button>)}</div>
      {prop.modulos.map((m, mi) => (
        <div key={mi} className="panel" style={{ marginTop: 14 }}>
          <div className="entre"><span className="mini mut2">MÓDULO {mi + 1}</span>{prop.modulos.length > 1 && <button className="enlace mal-txt" onClick={() => cambiar((y) => { y.modulos.splice(mi, 1); })}>Quitar módulo</button>}</div>
          <input className="campo" style={{ marginTop: 6, fontWeight: 600 }} value={m.titulo} onChange={(e) => cambiar((y) => { y.modulos[mi].titulo = e.target.value; })} aria-label="Título del módulo" />
          <div className="pila" style={{ marginTop: 10 }}>
            {m.lecciones.map((l, li) => (
              <div key={li} className="ficha">
                <div className="fila"><input className="campo crece" style={{ padding: '8px 10px' }} value={l.titulo} onChange={(e) => cambiar((y) => { y.modulos[mi].lecciones[li].titulo = e.target.value; })} aria-label="Título de la lección" />
                  <button className="icono-btn" aria-label="Quitar lección" onClick={() => cambiar((y) => { y.modulos[mi].lecciones.splice(li, 1); })}><Icono n="borrar" t={17} /></button></div>
                <p className="mini mut" style={{ marginTop: 6 }}>{l.objetivo}</p>
              </div>
            ))}
            <button className="enlace" onClick={() => cambiar((y) => { y.modulos[mi].lecciones.push({ titulo: 'Nueva lección', objetivo: 'Escribe arriba el tema de la lección.' }); })}>+ Añadir lección</button>
          </div>
        </div>
      ))}
      <div className="fila" style={{ marginTop: 18 }}>
        <button className="btn-sec crece" onClick={() => setEstado('escribir')}>Pedir otro</button>
        <button className="btn crece" onClick={guardar} disabled={!prop.titulo.trim() || !prop.modulos.some((m) => m.lecciones.length)}>Añadir programa</button>
      </div>
    </Capa>
  );

  return (
    <Capa titulo="Nuevo tema">
      <div className="crear-cab"><Icono n="ia" t={30} /><h2>¿Qué quieres aprender?</h2><p className="peq mut">Escríbelo con tus palabras. La IA propondrá un itinerario con módulos y lecciones progresivas que podrás modificar.</p></div>
      <textarea className="campo" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Por ejemplo: quiero aprender a detectar manipulaciones psicológicas" style={{ minHeight: 110 }} disabled={estado === 'cargando'} />
      <div className="fila" style={{ flexWrap: 'wrap', gap: 6, marginTop: 10 }}>{IDEAS.map((x) => <button key={x} className="chip" onClick={() => setTexto(x)}>{x.replace('Quiero ', '')}</button>)}</div>
      {error && <p className="peq mal-txt" style={{ marginTop: 12 }}>{error}</p>}
      <button className="btn ancho" style={{ marginTop: 16 }} onClick={proponer} disabled={texto.trim().length < 8 || estado === 'cargando'}>
        {estado === 'cargando' ? <><span className="cargando" />Diseñando el programa…</> : <><Icono n="ia" t={18} />Proponer programa</>}
      </button>
    </Capa>
  );
}
